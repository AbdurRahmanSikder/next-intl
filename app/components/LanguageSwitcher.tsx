'use client';

import {useRouter} from 'next/navigation';

export default function LanguageSwitcher() {
  const router = useRouter();

  const switchLocale = (locale: string) => {
    document.cookie = `locale=${locale}; path=/`;
    router.refresh(); // page reload না করে update হবে
  };

  return (
    <div>
      <button onClick={() => switchLocale('bn')}>বাংলা</button>
      <button onClick={() => switchLocale('en')}>English</button>
    </div>
  );
}