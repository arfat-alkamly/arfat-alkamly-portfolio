import apiHandler from "../server-dist/index.js";
import type { Env } from "../src/worker/index";

type HeaderValue = string | string[] | undefined;
type IncomingRequest = AsyncIterable<Uint8Array | string> & {
  method?: string;
  url?: string;
  headers: Record<string, HeaderValue>;
  socket?: { remoteAddress?: string };
};
type OutgoingResponse = {
  statusCode: number;
  setHeader(name: string, value: string | string[]): void;
  end(body?: Uint8Array | string): void;
};

export const config = { api: { bodyParser: false } };
const hopByHop = new Set(["connection","content-length","host","keep-alive","proxy-authenticate","proxy-authorization","te","trailer","transfer-encoding","upgrade"]);

export default async function handler(req: IncomingRequest, res: OutgoingResponse) {
  try {
    const method=(req.method||"GET").toUpperCase();
    const host=req.headers.host;
    if(!host){res.statusCode=400;res.setHeader("Content-Type","application/json; charset=utf-8");res.end(JSON.stringify({code:"INVALID_HOST"}));return;}
    const forwardedProto=req.headers["x-forwarded-proto"];
    const protocol=(Array.isArray(forwardedProto)?forwardedProto[0]:forwardedProto||"https").split(",")[0].trim();
    const url=new URL(req.url||"/api/index",`${protocol}://${host}`);

    // Vercel routes every /api/* request to this stable function endpoint.
    // Restore the original API path before passing the request to the API handler.
    const apiPath=url.searchParams.get("__path");
    url.searchParams.delete("__path");
    if(!apiPath || !/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(apiPath)){
      res.statusCode=404;res.setHeader("Content-Type","application/json; charset=utf-8");
      res.end(JSON.stringify({error:"NOT_FOUND"}));return;
    }
    url.pathname=`/api/${apiPath}`;

    const headers=new Headers();
    for(const [name,value] of Object.entries(req.headers)){
      const key=name.toLowerCase();
      if(hopByHop.has(key)||value===undefined)continue;
      headers.set(key,Array.isArray(value)?value.join(", "):value);
    }
    if(!headers.has("x-forwarded-for")&&req.socket?.remoteAddress)headers.set("x-forwarded-for",req.socket.remoteAddress);
    let body:Uint8Array|undefined;
    if(method!=="GET"&&method!=="HEAD"){
      const chunks:Uint8Array[]=[];let length=0;
      for await(const chunk of req){const bytes=typeof chunk==="string"?new TextEncoder().encode(chunk):new Uint8Array(chunk);chunks.push(bytes);length+=bytes.byteLength;}
      if(length){body=new Uint8Array(length);let offset=0;for(const chunk of chunks){body.set(chunk,offset);offset+=chunk.byteLength;}}
    }
    const request=new Request(url,{method,headers,...(body?{body:body as BodyInit}:{})});
    const runtime=(globalThis as typeof globalThis & {process?:{env?:Record<string,string|undefined>}}).process?.env??{};
    const env:Env={DATABASE_URL:runtime.DATABASE_URL??"",NEON_AUTH_BASE_URL:runtime.NEON_AUTH_BASE_URL??"",NEON_AUTH_JWKS_URL:runtime.NEON_AUTH_JWKS_URL??""};
    const response=await apiHandler.fetch(request,env);
    res.statusCode=response.status;
    const responseHeaders=response.headers as Headers & {getSetCookie?:()=>string[]};
    const cookies=responseHeaders.getSetCookie?.()??[];
    response.headers.forEach((value,name)=>{if(name.toLowerCase()!=="set-cookie")res.setHeader(name,value);});
    if(cookies.length)res.setHeader("Set-Cookie",cookies);
    const responseBody=new Uint8Array(await response.arrayBuffer());
    res.end(method==="HEAD"?undefined:responseBody);
  }catch{
    res.statusCode=500;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");
    res.end(JSON.stringify({code:"INTERNAL_SERVER_ERROR"}));
  }
}
