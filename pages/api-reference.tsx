import dynamic from 'next/dynamic';
import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTheme } from 'next-themes';
import { useEffect } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import 'swagger-ui-react/swagger-ui.css';

const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

export default function ApiReference() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <Head>
        <title>API Reference – DocPortal</title>
      </Head>
      <div className={`min-h-screen ${mounted && theme === 'dark' ? 'dark' : ''}`}>
        <div className="min-h-screen bg-white dark:bg-gray-950">
          <header className="sticky top-0 z-50 h-16 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm flex items-center px-6 gap-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 dark:text-white no-underline">
              <BookOpen size={20} className="text-blue-500" />DocPortal
            </Link>
            <div className="flex-1" />
            <Link href="/docs/v1/introduction"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 no-underline transition-colors">
              <ArrowLeft size={14} />Back to Docs
            </Link>
          </header>
          <div className="max-w-6xl mx-auto px-6 py-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">API Reference</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-8">Interactive API documentation powered by OpenAPI 3.0</p>
            <div className="rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden bg-white">
              <SwaggerUI url="/openapi.json" docExpansion="list" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await serverSideTranslations(locale || 'en', ['common'])) },
});
