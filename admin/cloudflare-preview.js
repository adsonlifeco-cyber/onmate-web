/* Decap 3.17.3 reads commit statuses; Cloudflare reports GitHub Check Runs. */
(function(){
 const backend=CMS.getBackend('github').BackendClass.prototype;
 const original=backend.getDeployPreview;
 backend.getDeployPreview=async function(collection,slug){
  const existing=await original.call(this,collection,slug);
  if(existing)return existing;
  try{
   const branch='cms/'+this.api.generateContentKey(collection,slug);
   const pr=await this.api.getBranchPullRequest(branch);
   const sha=pr.head.sha;
   const result=await this.api.request(this.api.originRepoURL+'/commits/'+sha+'/check-runs');
   const runs=(result.check_runs||[]).filter(r=>r.head_sha===sha&&r.app?.slug==='cloudflare-workers-and-pages').sort((a,b)=>b.id-a.id);
   for(const run of runs){
    const text=(run.output?.summary||'')+' '+(run.output?.text||'');
    const url=text.match(/https:\/\/[a-z0-9-]+\.onmate-web\.pages\.dev(?=[/\s)\]"<>]|$)/)?.[0];
    if(url)return {url,status:run.conclusion==='success'?'success':'other'};
   }
  }catch{/* A draft has no preview until its first build finishes. */}
  return null;
 };
})();
