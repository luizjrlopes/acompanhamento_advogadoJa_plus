'use client';
import {frontPath} from '@/app/utils/deployPaths';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Splash } from '../styles/splash';
import { routes } from '../utils/routes';

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    router.prefetch(routes.welcome);
    const timer = window.setTimeout(() => router.replace(routes.welcome), 2000);
    return () => window.clearTimeout(timer);
  }, [router]);

  return (
    <Splash>
      <div>
        <div className="mark">
          <Image src={frontPath("/identidade/3ca03e19ad338716.svg")} alt="" width={41} height={41} priority />
        </div>
        <h1>AdvogadoJá<span>Plus</span></h1>
      </div>
    </Splash>
  );
}
