import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col">
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2 text-blue-600 font-medium transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>דף הבית</span>
        </Link>

        <div className="text-2xl font-black text-slate-800 tracking-tight text-center flex-grow">
          Avraham<span className="text-blue-600">.</span>Portfolio
        </div>

        <div className="w-20 hidden md:block" />
      </header>

      <main className="flex-grow flex flex-col items-center text-center px-6 py-12 md:py-16 bg-gradient-to-b from-white to-blue-50/30">
        <div className="w-40 h-40 md:w-48 md:h-48 mb-8 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-slate-100 flex items-center justify-center transition-transform hover:scale-105 duration-300">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.jpg" alt="אברהם מועלם" className="w-full h-full object-cover" />
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-4 tracking-tight">אברהם מועלם</h1>
        <h2 className="text-2xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4 pb-1 max-w-4xl leading-tight">
          מנהל מוצר, דאטה ו-BI | מוביל טרנספורמציה דיגיטלית
        </h2>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl leading-relaxed mb-14 font-medium">
          הופך נתונים ופעולות ידניות למערכות חיות שמייצרות שורת רווח
        </p>

        <section className="w-full max-w-3xl text-right mb-14 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 text-center md:text-right border-b border-slate-200 pb-3">היכרות קצרה</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            החיים לימדו אותי לקחת אחריות מגיל צעיר מאוד. מתוך המציאות הזו צמחתי להיות מנהל, יזם ואיש של תהליכים. כסטודנט שנה ה&apos; להנדסת תעשייה וניהול, השילוב בין הניסיון המעשי שצברתי בניהול ורכש לבין הידע האנליטי וההנדסי, נותן לי יתרון משמעותי: אני מבין את העסק מקצה לקצה.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            אני מחפש את האתגר הבא כמנהל מוצר , מנתח מערכות או מוביל BI. המטרה שלי היא להשתמש בטכנולוגיה כארגז כלים, להחליף עבודת ניירת ידנית בממשקים חיים, ולהפוך נתונים מבולגנים לתובנות חדות שמשפרות את התפעול ומגדילות את הרווחיות של העסק.
          </p>
        </section>

        <div className="flex flex-col items-center gap-4 w-full px-4">
          <Link
            href="/projects"
            className="bg-blue-600 text-white w-full sm:w-72 justify-center px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3"
          >
            <span>לפרויקטים שלי</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-180" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>

          <a
            href="/Avraham_Moalem_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white w-full sm:w-72 justify-center px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3"
          >
            <span>הורדת קורות חיים</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </a>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
