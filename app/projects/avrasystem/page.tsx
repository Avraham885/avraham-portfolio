import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";
import ProjectStoryBlocks from "@/components/ProjectStoryBlocks";
import SiteFooter from "@/components/SiteFooter";

export default function AvraSystemProject() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col">
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/projects" className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span>חזרה לפרויקטים</span>
        </Link>
        <div className="text-xl font-black text-slate-800 tracking-tight">
          Avraham<span className="text-blue-600">.</span>Portfolio
        </div>
      </header>

      <main className="flex-grow py-16 px-6 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">AvraSystem - מערכת ניהול תורים</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            מערכת Full-Stack חכמה ומהירה שנבנתה כדי לפתור את כאב הראש של ניהול תורים בעסקים — ללקוחות קלות קביעה, לבעל העסק שליטה מרכזית ביומן ובשירותים.
          </p>
        </div>

        <div className="w-full rounded-2xl mb-12 flex items-center justify-center overflow-hidden border border-slate-200 bg-slate-100 py-8">
          <ZoomableImage src="/avrasystem-img.png" alt="AvraSystem Screenshot" />
        </div>

        <ProjectStoryBlocks
          borderAccentClass="border-t-blue-500"
          businessChallenge="ניהול תורים בעסקים נשען לעיתים קרובות על תיאומים ידניים, בלבול ביומן וחוסר נראות ללקוח — מה שיוצר חיכוכים, ביטולים ועומס על בעל העסק."
          solution="בניית מערכת Full-Stack: ממשק לקוח ולניהול מרכזי ב-Next.js ו-Tailwind, עם מסד נתונים ו-Auth ב-Supabase לניהול תורים, לקוחות, שירותים וזמינות בזמן אמת, ומסע משתמש שמקצר קביעת תור לכמה צעדים."
          impact="הפחתת עומס תיאום ידני, יומן אחד מרכזי, שליטה תפעולית טובה יותר וחוויית לקוח חלקה — פחות טעויות ויותר קיבולת לשירות."
          technologies="Next.js, Supabase, Tailwind CSS"
        />

        <div className="flex justify-center pb-10">
          <a
            href="https://avrasystem-v2.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3"
          >
            <span>למעבר למערכת החיה</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
