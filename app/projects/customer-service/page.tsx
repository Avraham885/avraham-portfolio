import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";
import ProjectStoryBlocks from "@/components/ProjectStoryBlocks";
import SiteFooter from "@/components/SiteFooter";

export default function CustomerServiceProject() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col">
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/projects" className="flex items-center gap-2 text-purple-600 font-medium hover:text-purple-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span>חזרה לפרויקטים</span>
        </Link>
        <div className="text-xl font-black text-slate-800 tracking-tight">
          Avraham<span className="text-purple-600">.</span>Portfolio
        </div>
      </header>

      <main className="flex-grow py-16 px-6 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">מערכת לניהול פניות</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            פלטפורמה ארגונית חכמה לניהול, מעקב וטיפול בפניות לקוחות — סדר, שקיפות ומהירות תגובה במקום כאוס.
          </p>
        </div>

        <div className="w-full rounded-2xl mb-12 flex items-center justify-center overflow-hidden border border-slate-200 bg-slate-100 py-8">
          <ZoomableImage src="/customer-service-img.png" alt="Customer Service System Screenshot" />
        </div>

        <ProjectStoryBlocks
          borderAccentClass="border-t-purple-500"
          businessChallenge="פניות לקוחות מתפזרות בין ערוצים ואנשים — קשה לעקוב אחרי סטטוס, זמני תגובה נמתחים ונוצר כאוס תפעולי."
          solution="פלטפורמה ארגונית ב-React עם שכבת נתונים ב-Supabase: טבלאות לקריאות, סטטוסים (פתוח / בטיפול / סגור) והרשאות, כדי לרכז את כל המידע במקום אחד."
          impact="סדר בתהליך השירות, מעקב אחרי פניות, קיצור זמני טיפול ושיפור חוויית לקוח ושקיפות למנהלים."
          technologies="React, Supabase, Netlify"
        />

        <div className="flex justify-center pb-10">
          <a
            href="https://avraham0customer0services.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3"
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
