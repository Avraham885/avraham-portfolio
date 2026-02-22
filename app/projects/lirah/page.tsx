import Link from 'next/link';
import ZoomableImage from '@/components/ZoomableImage';

export default function LirahProject() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col">
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/projects" className="flex items-center gap-2 text-cyan-600 font-medium hover:text-cyan-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span>חזרה לפרויקטים</span>
        </Link>
        <div className="text-xl font-black text-slate-800 tracking-tight">
          Avraham<span className="text-cyan-500">.</span>Portfolio
        </div>
      </header>

      <main className="flex-grow py-16 px-6 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-sm font-bold text-cyan-600 tracking-wider uppercase mb-3 block">Python | Streamlit | Data Processing</span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">LIRAH - שיבוץ משמרות חכם</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            מערכת תפעולית שנועדה לפתור את כאב הראש של ניהול סידור עבודה. המערכת מייעלת את תהליך שיבוץ העובדים למשמרות, חוסכת זמן יקר למנהלים, ומונעת טעויות אנוש ו"חורים" בסידור העבודה.
          </p>
        </div>

        {/* התמונה הנפתחת */}
        <div className="w-full rounded-2xl mb-12 flex items-center justify-center overflow-hidden border border-slate-200 bg-slate-100 py-8">
           <ZoomableImage src="/lirah-img.png" alt="LIRAH System Screenshot" />
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mb-12 border-t-4 border-t-cyan-500">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">מה עשיתי בפרויקט?</h2>
          <ul className="space-y-4 text-slate-600">
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-cyan-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              <span><strong>עיבוד וניתוח נתונים - Python:</strong> בניית לוגיקה שמקבלת את אילוצי העובדים, בקשות החופש והדרישות התפעוליות, ומעבדת אותם כדי לאפשר שיבוץ מהיר והוגן.</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-cyan-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
              <span><strong>פיתוח ממשק מהיר - Streamlit:</strong> הפיכת קוד פייתון טהור לאפליקציית ווב ויזואלית שמאפשרת למנהלים להעלות נתונים ולהפיק סידור עבודה בצורה ידידותית.</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-cyan-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span><strong>פתרון בעיה תפעולית:</strong> יישום פרקטי של הנדסת תעשייה וניהול - איתור צוואר בקבוק תפעולי (זמן תכנון סידור העבודה) ויצירת כלי טכנולוגי שחוסך שעות עבודה שבועיות.</span>
            </li>
          </ul>
        </div>

        <div className="flex justify-center pb-10">
          <a 
            href="https://avraham0employee0task.streamlit.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-cyan-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-cyan-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3"
          >
            <span>למעבר למערכת החיה</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          </a>
        </div>
      </main>
    </div>
  );
}