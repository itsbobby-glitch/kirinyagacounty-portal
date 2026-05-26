import Risinglogo from '@/app/ui/rising-logo.jpg';
import Waiguru from '@/public/waiguru.jpg';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import Link from 'next/link';

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-emerald-50 p-6 md:p-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8">
        <div className="flex w-full items-center justify-center rounded-[28px] bg-white px-6 py-5 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.18)] ring-1 ring-slate-200 md:px-8 md:py-6">
          <Image
            src={Risinglogo}
            alt="Rising logo"
            className="h-20 w-auto rounded-xl md:h-24"
          />
        </div>

        <section className="w-full rounded-[28px] bg-white px-8 py-10 text-center shadow-[0_20px_60px_-20px_rgba(15,23,42,0.18)] ring-1 ring-slate-200 md:px-14 md:py-14">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Kirinyaga County
            </p>
            <h1 className="text-2xl font-semibold leading-tight text-slate-900 md:text-4xl">
              County government of Kirinyaga <br></br>Office of the Governor
            </h1>
            <p className="text-base leading-7 text-slate-600 md:text-lg">
              Welcome to{' '}
              <a href="https://nextjs.org/learn/" className="font-semibold text-emerald-700 underline-offset-4 hover:underline">
                Kirinyaga rising
              </a>
              , the official place for service information and updates from Anne Waiguru.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 md:text-base"
            >
              <span>Log in</span>
              <ArrowRightIcon className="w-5 md:w-6" />
            </Link>
          </div>
        </section>
        <section className="w-full rounded-[28px] bg-white px-8 py-10 text-center shadow-[0_20px_60px_-20px_rgba(15,23,42,0.18)] ring-1 ring-slate-200 md:px-14 md:py-14">
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[280px,1fr] md:items-center md:text-left">
            <div className="mx-auto w-full max-w-[280px]">
              <Image
                src={Waiguru}
                alt="Anne Waiguru"
                className="h-auto w-full rounded-[24px] object-cover shadow-[0_20px_50px_-20px_rgba(15,23,42,0.25)]"
              />
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-semibold leading-tight text-slate-900 md:text-3xl">
                Our Governor Ann Waiguru
              </h2>
              <p className="text-base leading-7 text-slate-600 md:text-lg">
                Kirinyaga County is located in the central region of Kenya, known for its rich agricultural land and vibrant culture. The county is home to a diverse population and offers a range of services and opportunities for residents and visitors alike.
              </p>
            </div>
          </div>
        </section>

        <footer className="flex w-full flex-col items-center justify-center gap-1 border-t border-slate-200 pt-4 text-center text-sm text-slate-500 md:flex-row md:justify-between md:gap-0">
          <p>© {new Date().getFullYear()} Kirinyaga County. All rights reserved.</p>
          <p>Made by Brian-dev proudly</p>
        </footer>
      </div>
    </main>
  );
}
