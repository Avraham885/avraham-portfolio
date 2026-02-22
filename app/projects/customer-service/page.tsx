import Link from 'next/link';
import ZoomableImage from '@/components/ZoomableImage';

export default function CustomerServiceProject() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col">
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/projects" className="flex items-center gap-2 text-purple-600 font-medium hover:text-purple-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span>חזרה לפרויקטים</span>
        </Link>
        <div className="text-xl font-black text-slate-800 tracking-tight">
          Avraham<span className="text-purple-600">.</span>Portfolio
        </div>
      </header>

      <main className="flex-grow py-16 px-6 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-sm font-bold text-purple-600 tracking-wider uppercase mb-3 block">React | Supabase | Netlify</span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">מערכת לניהול פניות</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            פלטפורמה ארגונית חכמה המיועדת לניהול, מעקב וטיפול בפניות לקוחות. המערכת עושה סדר בארגון ומאפשרת לנציגי השירות ולמנהלים לראות את הסטטוס של כל קריאה, לייעל זמני תגובה ולספק חווית שירות חלקה.
          </p>
        </div>

        {/* התמונה הנפתחת */}
        <div className="w-full rounded-2xl mb-12 flex items-center justify-center overflow-hidden border border-slate-200 bg-slate-100 py-8">
           <ZoomableImage src="/customer-service-img.png" alt="Customer Service System Screenshot" />
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mb-12 border-t-4 border-t-purple-500">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">מה עשיתי בפרויקט?</h2>
          <ul className="space-y-4 text-slate-600">
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-purple-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span><strong>פיתוח ממשק משתמש ב-React:</strong> יצירת דפים דינמיים ורספונסיביים לפתיחת פניות חדשות ולפאנל ניהול של הנציגים.</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-purple-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span><strong>ארכיטקטורת נתונים ב-Supabase:</strong> בניית טבלאות מורכבות לקריאות שירות, סטטוסים (פתוח, בטיפול, סגור) והרשאות משתמשים מאובטחות.</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="h-6 w-6 text-purple-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span><strong>הבנה תפעולית:</strong> תכנון המערכת מנקודת מבט של מהנדס תעשייה וניהול - התמקדות בייעול תהליכים, מניעת צווארי בקבוק בטיפול בלקוחות ויצירת סדר.</span>
            </li>
          </ul>
        </div>

        <div className="flex justify-center pb-10">
          <a 
            href="https://avraham0customer0services.netlify.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-purple-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3"
          >
            <span>למעבר למערכת החיה</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          </a>
        </div>
      </main>
    </div>
  );
}