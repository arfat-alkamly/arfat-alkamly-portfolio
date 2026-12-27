import CredentialsCenter from '../../components/CredentialsCenter';

export const revalidate = 60;
import {allCredentials} from '../../data/credentials';
import {getCmsCollection,mergeCmsBySlug,toCmsCredential} from '../../lib/cms';

export default async function CredentialsPageEnglish() {
  const collection = await getCmsCollection('credential', 'en');
  const credentials = mergeCmsBySlug(allCredentials, collection, (record, previous) => toCmsCredential(record, previous, 'en'));
  return <CredentialsCenter locale="en" credentials={credentials} />;
}
