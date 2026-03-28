import type { Metadata, Viewport } from "next";
import { DM_Sans, Sora } from "next/font/google";
import { PageLoaderGate } from "@/components/PageLoaderGate";
import { ScrollProgress } from "@/components/ScrollProgress";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rudresh Shrirao — Software Engineer",
  description:
    "Software Development Engineer at Jio Platforms. React, Angular, TypeScript, Node.js. SIH 2022 National Winner.",
  openGraph: {
    title: "Rudresh Shrirao — Portfolio",
    description:
      "Software Development Engineer building responsive, data-driven web applications.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#020204",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${sora.variable}`} suppressHydrationWarning>
      <body
        className="font-sans min-h-screen min-h-[100dvh] antialiased [text-size-adjust:100%]"
        suppressHydrationWarning
      >
        {/*
          Inline script must live under <body>, not <html>. Strips Bitwarden attrs (bis_*) before hydration.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
var re=/^(bis_|__processed_)/;
function clean(el){if(!el||el.nodeType!==1)return;var a=el.attributes,i,n;for(i=a.length-1;i>=0;i--){n=a[i].name;if(re.test(n))el.removeAttribute(n);}}
function cleanDeep(el){clean(el);if(el.querySelectorAll)el.querySelectorAll("*").forEach(clean);}
var raf=0;function schedule(){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){cleanDeep(document.documentElement);});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",schedule);else schedule();
setTimeout(schedule,0);setTimeout(schedule,100);
new MutationObserver(function(recs){
for(var i=0;i<recs.length;i++){var r=recs[i];
if(r.type==="attributes"&&r.target&&r.attributeName&&re.test(r.attributeName))clean(r.target);
else if(r.type==="childList")r.addedNodes.forEach(function(n){if(n.nodeType===1)cleanDeep(n);});
}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true});
})();`,
          }}
        />
        <PageLoaderGate>
          {/* Horizontal clip only here: grows with page height so it does not create a second vertical scroll track (unlike overflow-x on html/body). */}
          <div className="min-h-[100dvh] w-full min-w-0 overflow-x-hidden">
            <ScrollProgress />
            {children}
          </div>
        </PageLoaderGate>
      </body>
    </html>
  );
}
