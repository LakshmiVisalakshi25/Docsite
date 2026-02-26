import { GetServerSideProps } from 'next';
export default function Home() { return null; }
export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: { destination: '/docs/v1/introduction', permanent: false },
});
