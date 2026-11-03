import {loadContent} from '../../tools/content.mjs';
export const {articles}=loadContent(undefined,{includeDrafts:process.env.CMS_INCLUDE_DRAFTS==='1'});
