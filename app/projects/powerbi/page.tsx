import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";
import ProjectStoryBlocks from "@/components/ProjectStoryBlocks";
import SiteFooter from "@/components/SiteFooter";

export default function PowerBIProject() {
  const biProjects = [
    {
      id: "olist",
      title: "ניתוח נתוני מכירות ולוגיסטיקה - E-commerce",
      businessChallenge:
        "פלטפורמת מסחר אלקטרוני מתמודדת עם אתגרים לוגיסטיים, בקרת מוכרים וצווארי בקבוק בשילוח — בלי נראות ברורה קשה לתעדף משאבים ולשפר שביעות רצון.",
      solution:
        "דשבורד Power BI שמאגד נתוני אוליסט: חיתוכי קטגוריות, מדדי שביעות רצון, זיהוי צווארי בקבוק בשילוח ומעקב אחר ביצועי מוכרים — מודל נתונים ומדדים (DAX) שמשרתים את השאלות העסקיות.",
      impact:
        "תובנות ויזואליות לתפעול ולוגיסטיקה, תמיכה בקבלת החלטות מהירה יותר ושיפור השליטה בבעיות ליבה במסחר אלקטרוני.",
      technologies: "Power BI, DAX, מודל נתונים",
      image: "/olist-dashboard.png",
      pdfFile: "Project_BI.pdf",
    },
    {
      id: "clinics",
      title: "ניתוח מדדי בריאות ויעילות תפעולית - רשת מרפאות",
      businessChallenge:
        "רשת מרפאות זקוקה למדדים שמאזנים בין טיפול רפואי לבין יעילות תפעולית ועלות — נתונים מפוזרים בלי תמונה אחת מובנת.",
      solution:
        "דשבורד Power BI בשני מישורים: הפן הרפואי (סוכר, התמחויות, גיל, מסת גוף) והפן התפעולי (עלות טיפול לפי מרפאה וחודש, רמות סיכון) — כדי לענות על דרישת מבחן ועל שאלות ניהוליות אמיתיות.",
      impact:
        "שקיפות למנהלים על ביצועים רפואיים ותפעוליים, בסיס לשיפור תהליכים ולניהול עלויות וסיכונים בצורה מבוססת נתונים.",
      technologies: "Power BI, DAX, מודל נתונים",
      image: "/clinics-dashboard.png",
      pdfFile: "Test_SA.pdf",
    },
    {
      id: "libraries",
      title: "ניתוח פעילות והשאלות - רשת ספריות",
      businessChallenge:
        'רשת ספריות בארה"ב צריכה להבין מנויים, פופולריות ספרים ויעילות תפעולית (כולל איחורים) — בלי ויזואליזציה קשה לזהות מגמות וצווארי בקבוק בסניפים.',
      solution:
        "דשבורד Power BI בשלושה מישורים: מנויים והתפלגות גילאים וסוגי מנוי, ניתוח ספרים לפי ז'אנר ושנת הוצאה, ויעילות תפעולית עם מעקב אחר איחורים בסניפים.",
      impact:
        "תמיכה בהחלטות תפעול ושירות, זיהוי דפוסי השאלה ועומסים, ושיפור השליטה באיכות השירות לעומת עלויות תפעול.",
      technologies: "Power BI, DAX, מודל נתונים",
      image: "/libraries-dashboard.png",
      pdfFile: "Test_EX3.pdf",
    },
  ];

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

      <main className="flex-grow py-16 px-6 max-w-5xl mx-auto w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">דשבורדים וניתוח נתונים</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            כאן מוצגים פרויקטים נבחרים שממחישים תרגום של שאלות עסקיות ותפעוליות לנראות ברורה: האתגר, מודל הנתונים והדשבורד, השפעה על החלטות, ושכבת הטכנולוגיה ב-Power BI.
          </p>
        </div>

        <div className="space-y-16">
          {biProjects.map((project, index) => (
            <div key={project.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="p-8 md:p-10 border-b border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-blue-100 text-blue-600 font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                    {index + 1}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800">{project.title}</h2>
                </div>
              </div>

              <div className="px-6 md:px-10 pt-2 pb-2">
                <ProjectStoryBlocks
                  embedded
                  borderAccentClass="border-t-blue-500"
                  businessChallenge={project.businessChallenge}
                  solution={project.solution}
                  impact={project.impact}
                  technologies={project.technologies}
                />
              </div>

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
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>צפה בדשבורד המלא (PDF)</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
