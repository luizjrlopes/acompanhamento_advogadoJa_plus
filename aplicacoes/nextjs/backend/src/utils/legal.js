function documents(){return {terms:{version:process.env.TERMS_VERSION||'',text:process.env.TERMS_TEXT||''},privacy:{version:process.env.PRIVACY_VERSION||'',text:process.env.PRIVACY_TEXT||''}};}
function versions(){const d=documents();return {terms:d.terms.text?d.terms.version:'',privacy:d.privacy.text?d.privacy.version:''};}
module.exports={documents,versions};
