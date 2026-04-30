import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";

export default function AllProjects() {
  const projects = [
    {
      id: "powerbi",
      title: "דשבורדים וניתוח נתונים",
      technologies: "Power BI | DAX | מודל נתונים",
      businessChallenge:
        "ארגונים זקוקים לנראות עסקית ותפעולית על נתוני מכירות, לוגיסטיקה, בריאות ושירות — בלי דשבורדים ברורים קשה לזהות צווארי בקבוק ולקבל החלטות בזמן.",
      image: "/olist-dashboard.png",
    },
    {
      id: "avrasystem",
      title: "AvraSystem - ניהול תורים",
      technologies: "Next.js | Supabase | Tailwind CSS",
      businessChallenge:
        "תיאום תורים ידני יוצר בלבול ביומן, ביטולים ועומס על בעל העסק — ללקוחות קשה לקבוע בקלות ולעסק אין שליטה מרכזית.",
      image: "/avrasystem-img.png",
    },
    {
      id: "investwise",
      title: "InvestWise",
      technologies: "Python | Streamlit | TiDB | SQL",
      businessChallenge:
        "מתחילים מתקשים לתרגם פרופיל פיננסי ורמת סיכון להמלצות השקעה ברורות, מעשיות ומיידיות.",
      image: "/investwise-img.png",
    },
    {
      id: "customer-service",
      title: "מערכת לניהול פניות",
      technologies: "React | Supabase | Netlify",
      businessChallenge:
        "פניות לקוחות מתפזרות בין אנשים וערוצים — קשה לעקוב אחרי סטטוס, זמני תגובה נמתחים ונוצר כאוס תפעולי.",
      image: "/customer-service-img.png",
    },
    {
      id: "lirah",
      title: "LIRAH - שיבוץ משמרות",
      technologies: "Python | Streamlit | עיבוד נתונים",
      businessChallenge:
        'ניהול סידור עבודה ושיבוץ משמרות בולע זמן מנהלים, נתון לטעויות ול"חורים" בתזמון בשטח.',
      image: "/lirah-img.png",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col">
      <header className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2 text-slate-600 font-medium hover:text-blue-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>חזרה לדף הבית</span>
        </Link>
        <div className="text-2xl font-black text-slate-800 tracking-tight">
          Avraham<span className="text-blue-600">.</span>Portfolio
        </div>
      </header>

      <main className="flex-grow py-16 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">הפרויקטים שלי</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            כל פרויקט כאן מסופר דרך עדשת הערך העסקי: האתגר בשטח, הארכיטקטורה והפתרון, השפעה על התפעול והרווחיות, ורק אז שכבת הטכנולוגיה שמממשת את זה.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              href={`/projects/${project.id}`}
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-all duration-300 hover:-translate-y-2 flex flex-col group cursor-pointer"
            >
              <div className="h-48 w-full overflow-hidden bg-slate-100 relative border-b border-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-grow flex flex-col text-right">
                <h2 className="text-xl font-bold text-slate-800 mb-3">{project.title}</h2>
                <p className="text-sm font-semibold text-slate-700 mb-1">האתגר העסקי:</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">{project.businessChallenge}</p>
                <p className="text-xs font-bold text-slate-500 mb-1">טכנולוגיות:</p>
                <p className="text-xs text-blue-600 font-semibold tracking-wide mb-6">{project.technologies}</p>
                <div className="mt-auto flex items-center gap-2 text-blue-600 font-medium group-hover:text-blue-800 transition-colors">
                  <span>כניסה לפרויקט</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
