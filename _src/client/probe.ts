/**
 * Stier, som automatiske sårbarhedsscannere typisk leder efter (WordPress, PHP, .env, .git,
 * databaseværktøjer, backupfiler m.m.). Ingen af dem findes på sitet, og GitHub Pages svarer 404.
 * Rammes en af dem, vises en neutral afvisning uden menu, links, annoncer eller måling,
 * så scanneren intet får ud af besøget og ikke tæller med i statistikken.
 */
const PATTERNS: RegExp[] = [
  /\.(php\d?|phtml|asp|aspx|ashx|jsp|jspx|cgi|pl|cfm|do|action)(\/|$|\?)/i,
  /\/(wp-|wordpress|xmlrpc|wlwmanifest)/i,
  /\/(phpmyadmin|pma|myadmin|mysql|adminer|dbadmin|sqladmin)/i,
  /\/\.(env|git|svn|hg|aws|ssh|docker|vscode|idea|ds_store|htaccess|htpasswd|npmrc|bash_history)/i,
  /\/(cgi-bin|server-status|server-info|actuator|console|solr|jenkins|manager\/html|boaform|hnap1)/i,
  /\/(admin|administrator|login|signin|user\/login|backend|cpanel|webmail|owa|autodiscover)(\/|$|\.)/i,
  /\.(sql|bak|old|orig|save|swp|tar|tgz|gz|zip|rar|7z|db|sqlite|log|ini|conf|pem|key|p12)$/i,
  /\/(backup|backups|dump|config|configuration|credentials|secrets?)(\.(json|ya?ml|xml|txt|js))?$/i,
  /\/(vendor\/phpunit|eval-stdin|shell|cmd|telescope|_profiler|debug|\.well-known\/(?!security\.txt))/i,
];

export function isProbe(path: string = location.pathname): boolean {
  let p = path;
  try { p = decodeURIComponent(path); } catch { /* ugyldig kodning er i sig selv mistænkelig */ return true; }
  return PATTERNS.some((re) => re.test(p));
}
