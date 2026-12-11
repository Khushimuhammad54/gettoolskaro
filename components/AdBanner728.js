// Adsterra 728x90 leaderboard banner (key f478a0b2ab083a5626b6c1a667ce4c77).
// The ad code is injected verbatim via dangerouslySetInnerHTML so it runs
// exactly as Adsterra provided it during the server-rendered page load.
// This component lives in the shared _app layout, which stays mounted
// across client-side navigations, so the ad scripts are not re-executed
// after the initial load. The wrapper clips the fixed 728px ad on narrow
// screens so it never breaks the mobile layout.
const AD_HTML =
  '<script type="text/javascript">\n' +
  "  atOptions = {\n" +
  "    'key' : 'f478a0b2ab083a5626b6c1a667ce4c77',\n" +
  "    'format' : 'iframe',\n" +
  "    'height' : 90,\n" +
  "    'width' : 728,\n" +
  "    'params' : {}\n" +
  '  };\n' +
  '</script>\n' +
  '<script data-cfasync="false" src="https://bauval.org/22/f478a0b2ab083a5626b6c1a667ce4c77"></script>';

export default function AdBanner728() {
  return (
    <div
      className="tk-ad tk-ad-728"
      style={{ maxWidth: '100%', overflow: 'hidden', textAlign: 'center', margin: '12px auto' }}
      dangerouslySetInnerHTML={{ __html: AD_HTML }}
    />
  );
}
