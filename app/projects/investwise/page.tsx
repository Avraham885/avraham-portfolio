import Link from 'next/link';
import ZoomableImage from '@/components/ZoomableImage';

export default function InvestWiseProject() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col">
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/projects" className="flex items-center gap-2 text-emerald-600 font-medium hover:text-emerald-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span>חזרה לפרויקטים</span>
        </Link>
        <div className="text-xl font-black text-slate-800 tracking-tight">
          Avraham<span className="text-emerald-600">.</span>Portfolio
        </div>
      </header>

      <main className="flex-grow py-16 px-6 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-sm font-bold text-emerald-600 tracking-wider uppercase mb-3 block">Python | Streamlit | TiDB | SQL</span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">InvestWise - ייעוץ השקעות חכם</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            מיני-סטארטאפ שפותח יחד עם חבריי לכיתה במטרה להנגיש את עולם ההשקעות למתחילים. המערכת מנתחת את הפרופיל הפיננסי של המשתמש, מטרותיו ורמת הסיכון שהוא מוכן לקחת, ומייצרת המלצות השקעה מותאמות אישית באמצעות מודל חכם.
          </p>
        </div>

        {/* התמונה הנפתחת */}
        <div className="w-full rounded-2xl mb-12 flex items-center justify-center overflow-hidden border border-slate-200 bg-slate-100 py-8">
           <ZoomableImage src="/investwise-img.png" alt="InvestWise System Screenshot" />
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mb-12 border-t-4 border-t-emerald-500">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">מה עשיתי בפרויקט?</h2>
          <ul className="space-y-4 text-slate-600">
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              <span><strong>פיתוח אלגוריתמיקה - Python:</strong> מימוש מודל מבוסס עצי החלטה שמתרגם תשובות של המשתמש להמלצות השקעה קונקרטיות וברורות.</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
              <span><strong>שימוש בנתונים פיננסים בזמן אמת - yfinance:</strong> מימוש האלגוריתם על בסיס נתונים של 10 שנים אחרונות, שמירת נתונים בJSON למניעת קריסה ושימוש במודעות פיננסיות רלוונטיות.</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
              <span><strong>ניהול מסד נתונים - TiDB & SQL:</strong> הקמה וניהול של דאטה-בייס מתקדם בענן הכולל רישום משתמשים, שמירת היסטוריית בחירות וניהול פרופילי השקעה.</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span><strong>ממשק משתמש ב - Streamlit:</strong> יצירת אפליקציית ווב אינטראקטיבית וחלקה המאפשרת למשתמשים להירשם, לסמן נתונים בסיסיים ולקבל תוצאות חזותיות באופן מיידי.</span>
            </li>
          </ul>
        </div>

        <div className="flex justify-center pb-10">
          <a 
            href="https://investwise-app.streamlit.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-emerald-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3"
          >
            <span>למעבר לאפליקציה</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          </a>
        </div>
      </main>
    </div>
  );
}