import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";
import ProjectStoryBlocks from "@/components/ProjectStoryBlocks";
import SiteFooter from "@/components/SiteFooter";

export default function LirahProject() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col">
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/projects" className="flex items-center gap-2 text-cyan-600 font-medium hover:text-cyan-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span>חזרה לפרויקטים</span>
        </Link>
        <div className="text-xl font-black text-slate-800 tracking-tight">
          Avraham<span className="text-cyan-500">.</span>Portfolio
        </div>
      </header>

      <main className="flex-grow py-16 px-6 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">LIRAH - שיבוץ משמרות חכם</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            מערכת תפעולית שנועדה לפתור את כאב הראש של ניהול סידור עבודה — שיבוץ מהיר, הוגן ופחות תלות בניירת וטבלאות ידניות.
          </p>
        </div>

        <div className="w-full rounded-2xl mb-12 flex items-center justify-center overflow-hidden border border-slate-200 bg-slate-100 py-8">
          <ZoomableImage src="/lirah-img.png" alt="LIRAH System Screenshot" />
        </div>

        <ProjectStoryBlocks
          borderAccentClass="border-t-cyan-500"
          businessChallenge={'ניהול סידור עבודה ושיבוץ משמרות תופס זמן מנהלים, נתון לטעויות אנוש ול"חורים" בתזמון.'}
          solution="מערכת תפעולית עם לוגיקה ב-Python שמעבדת אילוצי עובדים, בקשות חופש ודרישות תפעוליות; ממשק Streamlit להעלאת נתונים והפקת סידור עבודה מהיר וברור."
          impact="חיסכון משמעותי בשעות תכנון שבועיות, שיבוץ הוגן ויעיל יותר, ופחות תקלות תזמון בשטח."
          technologies="Python, Streamlit, עיבוד וניתוח נתונים"
        />

        <div className="flex justify-center pb-10">
          <a
            href="https://avraham0employee0task.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cyan-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-cyan-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3"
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
