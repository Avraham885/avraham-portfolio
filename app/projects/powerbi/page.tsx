import Link from 'next/link';
import ZoomableImage from '@/components/ZoomableImage';

export default function PowerBIProject() {
  const biProjects = [
    {
      id: 'olist',
      title: 'ניתוח נתוני מכירות ולוגיסטיקה - E-commerce',
      objective: 'פרויקט מסכם בקורס בינה עסקית שבו ניתחתי נתוני מסחר אלקטרוני של פלטפורמת אוליסט הברזילאית. המטרה היא להציג ויזואלית התמודדות עם אתגרים לוגיסטיים ובקרת מוכרים. הדשבורד מציג צווארי בקבוק בשילוח, חיתוכי קטגוריות ומדדי שביעות רצון. שימוש ב -Power BI',
      image: '/olist-dashboard.png',
      pdfFile: 'Project_BI.pdf'
    },
    {
      id: 'clinics',
      title: 'ניתוח מדדי בריאות ויעילות תפעולית - רשת מרפאות',
      objective: 'ניתוח מערכת מדדים עבור רשת מרפאות פרטיות, שבוצע כמענה לדרישת מבחן. הניתוח מחולק לשניים: הפן הרפואי כמו רמות סוכר בחלוקה להתמחויות, קבוצות גיל ופיזור מסת גוף, והפן של היעילות התפעולית עלויות כמו טיפול לפי מרפאות, חודשים ורמות סיכון. שימוש ב - PowerBI',
      image: '/clinics-dashboard.png',
      pdfFile: 'Test_SA.pdf'
    },
    {
      id: 'libraries',
      title: 'ניתוח פעילות והשאלות - רשת ספריות',
      objective: 'פרויקט המנתח וממפה פעילות של רשת ספריות בארה"ב. הדשבורד מספק מענה עסקי בשלושה מישורים: ניתוח מנויים, התפלגות גילאים וסוגי מנוי, ניתוח נתוני ספרים, פופולריות לפי ז\'אנר ושנת הוצאה ויעילות תפעולית הכוללת מעקב אחר איחורים בסניפים. שימוש ב - PowerBI',
      image: '/libraries-dashboard.png',
      pdfFile: 'Test_EX3.pdf'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col">
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/projects" className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span>חזרה לפרויקטים</span>
        </Link>
        <div className="text-xl font-black text-slate-800 tracking-tight">
          Avraham<span className="text-blue-600">.</span>Portfolio
        </div>
      </header>

      <main className="flex-grow py-16 px-6 max-w-5xl mx-auto w-full">
        <div className="text-center mb-16">
          <span className="text-sm font-bold text-blue-600 tracking-wider uppercase mb-2 block">Power BI | DAX | Data Modeling</span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">דשבורדים וניתוח נתונים</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            כאן מוצגים פרויקטים נבחרים הממחישים את היכולת שלי לאפיין דרישות עסקיות, לנתח נתונים גולמיים, ולייצר תצוגות ויזואליות המסייעות לקבלת החלטות מבוססות נתונים.
          </p>
        </div>

        <div className="space-y-16">
          {biProjects.map((project, index) => (
            <div key={project.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              
              <div className="p-8 md:p-10 border-b border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 text-blue-600 font-bold w-8 h-8 rounded-full flex items-center justify-center">
                    {index + 1}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800">{project.title}</h2>
                </div>
                
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-6 text-slate-600 leading-relaxed">
                  <strong className="text-slate-800 block mb-2">אפיון ומטרת הניתוח:</strong>
                  {project.objective}
                </div>
              </div>

              {/* כאן אנחנו משתמשים ברכיב שיצרנו! */}
              <div className="bg-slate-100 p-6 flex items-center justify-center">
                <ZoomableImage src={project.image} alt={`צילום מסך של ${project.title}`} />
              </div>

              <div className="p-6 bg-white flex justify-center">
                <a 
                  href={`/${project.pdfFile}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  <span>צפה בדשבורד המלא (PDF)</span>
                </a>
              </div>

            </div>
          ))}
        </div>
      </main>
    </div>
  );
}