"use strict";var Pacioli=(()=>{var N1=Object.create;var Zl=Object.defineProperty;var U1=Object.getOwnPropertyDescriptor;var O1=Object.getOwnPropertyNames;var F1=Object.getPrototypeOf,B1=Object.prototype.hasOwnProperty;var Mf=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports),k1=(n,t)=>{for(var e in t)Zl(n,e,{get:t[e],enumerable:!0})},Rm=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of O1(t))!B1.call(n,r)&&r!==e&&Zl(n,r,{get:()=>t[r],enumerable:!(i=U1(t,r))||i.enumerable});return n};var jl=(n,t,e)=>(e=n!=null?N1(F1(n)):{},Rm(t||!n||!n.__esModule?Zl(e,"default",{value:n,enumerable:!0}):e,n)),V1=n=>Rm(Zl({},"__esModule",{value:!0}),n);var ec=Mf((exports,module)=>{"use strict";var numeric=typeof exports>"u"?(function(){}):exports;typeof globalThis<"u"&&(globalThis.numeric=numeric);numeric.version="1.2.6";numeric.bench=function(t,e){var i,r,s,o;for(typeof e>"u"&&(e=15),s=.5,i=new Date;;){for(s*=2,o=s;o>3;o-=4)t(),t(),t(),t();for(;o>0;)t(),o--;if(r=new Date,r-i>e)break}for(o=s;o>3;o-=4)t(),t(),t(),t();for(;o>0;)t(),o--;return r=new Date,1e3*(3*s-1)/(r-i)};numeric._myIndexOf=(function(t){var e=this.length,i;for(i=0;i<e;++i)if(this[i]===t)return i;return-1});numeric.myIndexOf=Array.prototype.indexOf?Array.prototype.indexOf:numeric._myIndexOf;numeric.Function=Function;numeric.precision=4;numeric.largeArray=50;numeric.prettyPrint=function(t){function e(s){if(s===0)return"0";if(isNaN(s))return"NaN";if(s<0)return"-"+e(-s);if(isFinite(s)){var o=Math.floor(Math.log(s)/Math.log(10)),a=s/Math.pow(10,o),l=a.toPrecision(numeric.precision);return parseFloat(l)===10&&(o++,a=1,l=a.toPrecision(numeric.precision)),parseFloat(l).toString()+"e"+o.toString()}return"Infinity"}var i=[];function r(s){var o;if(typeof s>"u")return i.push(Array(numeric.precision+8).join(" ")),!1;if(typeof s=="string")return i.push('"'+s+'"'),!1;if(typeof s=="boolean")return i.push(s.toString()),!1;if(typeof s=="number"){var a=e(s),l=s.toPrecision(numeric.precision),c=parseFloat(s.toString()).toString(),h=[a,l,c,parseFloat(l).toString(),parseFloat(c).toString()];for(o=1;o<h.length;o++)h[o].length<a.length&&(a=h[o]);return i.push(Array(numeric.precision+8-a.length).join(" ")+a),!1}if(s===null)return i.push("null"),!1;if(typeof s=="function"){i.push(s.toString());var u=!1;for(o in s)s.hasOwnProperty(o)&&(u?i.push(`,
`):i.push(`
{`),u=!0,i.push(o),i.push(`: 
`),r(s[o]));return u&&i.push(`}
`),!0}if(s instanceof Array){if(s.length>numeric.largeArray)return i.push("...Large Array..."),!0;var u=!1;for(i.push("["),o=0;o<s.length;o++)o>0&&(i.push(","),u&&i.push(`
 `)),u=r(s[o]);return i.push("]"),!0}i.push("{");var u=!1;for(o in s)s.hasOwnProperty(o)&&(u&&i.push(`,
`),u=!0,i.push(o),i.push(`: 
`),r(s[o]));return i.push("}"),!0}return r(t),i.join("")};numeric.parseDate=function(t){function e(i){if(typeof i=="string")return Date.parse(i.replace(/-/g,"/"));if(!(i instanceof Array))throw new Error("parseDate: parameter must be arrays of strings");var r=[],s;for(s=0;s<i.length;s++)r[s]=e(i[s]);return r}return e(t)};numeric.parseFloat=function(t){function e(i){if(typeof i=="string")return parseFloat(i);if(!(i instanceof Array))throw new Error("parseFloat: parameter must be arrays of strings");var r=[],s;for(s=0;s<i.length;s++)r[s]=e(i[s]);return r}return e(t)};numeric.parseCSV=function(t){var e=t.split(`
`),i,r,s=[],o=/(([^'",]*)|('[^']*')|("[^"]*")),/g,a=/^\s*(([+-]?[0-9]+(\.[0-9]*)?(e[+-]?[0-9]+)?)|([+-]?[0-9]*(\.[0-9]+)?(e[+-]?[0-9]+)?))\s*$/,l=function(f){return f.substr(0,f.length-1)},c=0;for(r=0;r<e.length;r++){var h=(e[r]+",").match(o),u;if(h.length>0){for(s[c]=[],i=0;i<h.length;i++)u=l(h[i]),a.test(u)?s[c][i]=parseFloat(u):s[c][i]=u;c++}}return s};numeric.toCSV=function(t){var e=numeric.dim(t),i,r,s,o,a,l;for(s=e[0],o=e[1],l=[],i=0;i<s;i++){for(a=[],r=0;r<s;r++)a[r]=t[i][r].toString();l[i]=a.join(", ")}return l.join(`
`)+`
`};numeric.getURL=function(t){var e=new XMLHttpRequest;return e.open("GET",t,!1),e.send(),e};numeric.imageURL=function(t){function e(y){var P=y.length,S,D,w,F,d,x,_,M,E="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",R="";for(S=0;S<P;S+=3)D=y[S],w=y[S+1],F=y[S+2],d=D>>2,x=((D&3)<<4)+(w>>4),_=((w&15)<<2)+(F>>6),M=F&63,S+1>=P?_=M=64:S+2>=P&&(M=64),R+=E.charAt(d)+E.charAt(x)+E.charAt(_)+E.charAt(M);return R}function i(y,P,S){typeof P>"u"&&(P=0),typeof S>"u"&&(S=y.length);var D=[0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],w=-1,F=0,d=y.length,x;for(x=P;x<S;x++)F=(w^y[x])&255,w=w>>>8^D[F];return w^-1}var r=t[0].length,s=t[0][0].length,o,a,l,c,h,u,f,p,m,b,v,g=[137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,s>>24&255,s>>16&255,s>>8&255,s&255,r>>24&255,r>>16&255,r>>8&255,r&255,8,2,0,0,0,-1,-2,-3,-4,-5,-6,-7,-8,73,68,65,84,8,29];for(v=i(g,12,29),g[29]=v>>24&255,g[30]=v>>16&255,g[31]=v>>8&255,g[32]=v&255,o=1,a=0,p=0;p<r;p++){for(p<r-1?g.push(0):g.push(1),u=3*s+1+(p===0)&255,f=3*s+1+(p===0)>>8&255,g.push(u),g.push(f),g.push(~u&255),g.push(~f&255),p===0&&g.push(0),m=0;m<s;m++)for(c=0;c<3;c++)u=t[c][p][m],u>255?u=255:u<0?u=0:u=Math.round(u),o=(o+u)%65521,a=(a+o)%65521,g.push(u);g.push(0)}return b=(a<<16)+o,g.push(b>>24&255),g.push(b>>16&255),g.push(b>>8&255),g.push(b&255),h=g.length-41,g[33]=h>>24&255,g[34]=h>>16&255,g[35]=h>>8&255,g[36]=h&255,v=i(g,37),g.push(v>>24&255),g.push(v>>16&255),g.push(v>>8&255),g.push(v&255),g.push(0),g.push(0),g.push(0),g.push(0),g.push(73),g.push(69),g.push(78),g.push(68),g.push(174),g.push(66),g.push(96),g.push(130),"data:image/png;base64,"+e(g)};numeric._dim=function(t){for(var e=[];typeof t=="object";)e.push(t.length),t=t[0];return e};numeric.dim=function(t){var e,i;return typeof t=="object"?(e=t[0],typeof e=="object"?(i=e[0],typeof i=="object"?numeric._dim(t):[t.length,e.length]):[t.length]):[]};numeric.mapreduce=function(t,e){return Function("x","accum","_s","_k",'if(typeof accum === "undefined") accum = '+e+`;
if(typeof x === "number") { var xi = x; `+t+`; return accum; }
if(typeof _s === "undefined") _s = numeric.dim(x);
if(typeof _k === "undefined") _k = 0;
var _n = _s[_k];
var i,xi;
if(_k < _s.length-1) {
    for(i=_n-1;i>=0;i--) {
        accum = arguments.callee(x[i],accum,_s,_k+1);
    }    return accum;
}
for(i=_n-1;i>=1;i-=2) { 
    xi = x[i];
    `+t+`;
    xi = x[i-1];
    `+t+`;
}
if(i === 0) {
    xi = x[i];
    `+t+`
}
return accum;`)};numeric.mapreduce2=function(t,e){return Function("x",`var n = x.length;
var i,xi;
`+e+`;
for(i=n-1;i!==-1;--i) { 
    xi = x[i];
    `+t+`;
}
return accum;`)};numeric.same=function n(t,e){var i,r;if(!(t instanceof Array)||!(e instanceof Array)||(r=t.length,r!==e.length))return!1;for(i=0;i<r;i++)if(t[i]!==e[i])if(typeof t[i]=="object"){if(!n(t[i],e[i]))return!1}else return!1;return!0};numeric.rep=function(t,e,i){typeof i>"u"&&(i=0);var r=t[i],s=Array(r),o;if(i===t.length-1){for(o=r-2;o>=0;o-=2)s[o+1]=e,s[o]=e;return o===-1&&(s[0]=e),s}for(o=r-1;o>=0;o--)s[o]=numeric.rep(t,e,i+1);return s};numeric.dotMMsmall=function(t,e){var i,r,s,o,a,l,c,h,u,f,p,m,b,v;for(o=t.length,a=e.length,l=e[0].length,c=Array(o),i=o-1;i>=0;i--){for(h=Array(l),u=t[i],s=l-1;s>=0;s--){for(f=u[a-1]*e[a-1][s],r=a-2;r>=1;r-=2)p=r-1,f+=u[r]*e[r][s]+u[p]*e[p][s];r===0&&(f+=u[0]*e[0][s]),h[s]=f}c[i]=h}return c};numeric._getCol=function(t,e,i){var r=t.length,s;for(s=r-1;s>0;--s)i[s]=t[s][e],--s,i[s]=t[s][e];s===0&&(i[0]=t[0][e])};numeric.dotMMbig=function(t,e){var i=numeric._getCol,r=e.length,s=Array(r),o=t.length,a=e[0].length,l=new Array(o),c,h=numeric.dotVV,u,f,p,m;for(--r,--o,u=o;u!==-1;--u)l[u]=Array(a);for(--a,u=a;u!==-1;--u)for(i(e,u,s),f=o;f!==-1;--f)m=0,c=t[f],l[f][u]=h(c,s);return l};numeric.dotMV=function(t,e){var i=t.length,r=e.length,s,o=Array(i),a=numeric.dotVV;for(s=i-1;s>=0;s--)o[s]=a(t[s],e);return o};numeric.dotVM=function(t,e){var i,r,s,o,a,l,c,h,u,f,p,m,b,v,g,y,P,S,D;for(o=t.length,a=e[0].length,c=Array(a),s=a-1;s>=0;s--){for(f=t[o-1]*e[o-1][s],r=o-2;r>=1;r-=2)p=r-1,f+=t[r]*e[r][s]+t[p]*e[p][s];r===0&&(f+=t[0]*e[0][s]),c[s]=f}return c};numeric.dotVV=function(t,e){var i,r=t.length,s,o=t[r-1]*e[r-1];for(i=r-2;i>=1;i-=2)s=i-1,o+=t[i]*e[i]+t[s]*e[s];return i===0&&(o+=t[0]*e[0]),o};numeric.dot=function(t,e){var i=numeric.dim;switch(i(t).length*1e3+i(e).length){case 2002:return e.length<10?numeric.dotMMsmall(t,e):numeric.dotMMbig(t,e);case 2001:return numeric.dotMV(t,e);case 1002:return numeric.dotVM(t,e);case 1001:return numeric.dotVV(t,e);case 1e3:return numeric.mulVS(t,e);case 1:return numeric.mulSV(t,e);case 0:return t*e;default:throw new Error("numeric.dot only works on vectors and matrices")}};numeric.diag=function(t){var e,i,r,s=t.length,o=Array(s),a;for(e=s-1;e>=0;e--){for(a=Array(s),i=e+2,r=s-1;r>=i;r-=2)a[r]=0,a[r-1]=0;for(r>e&&(a[r]=0),a[e]=t[e],r=e-1;r>=1;r-=2)a[r]=0,a[r-1]=0;r===0&&(a[0]=0),o[e]=a}return o};numeric.getDiag=function(n){var t=Math.min(n.length,n[0].length),e,i=Array(t);for(e=t-1;e>=1;--e)i[e]=n[e][e],--e,i[e]=n[e][e];return e===0&&(i[0]=n[0][0]),i};numeric.identity=function(t){return numeric.diag(numeric.rep([t],1))};numeric.pointwise=function(t,e,i){typeof i>"u"&&(i="");var r=[],s,o=/\[i\]$/,a,l="",c=!1;for(s=0;s<t.length;s++)o.test(t[s])?(a=t[s].substring(0,t[s].length-3),l=a):a=t[s],a==="ret"&&(c=!0),r.push(a);return r[t.length]="_s",r[t.length+1]="_k",r[t.length+2]='if(typeof _s === "undefined") _s = numeric.dim('+l+`);
if(typeof _k === "undefined") _k = 0;
var _n = _s[_k];
var i`+(c?"":", ret = Array(_n)")+`;
if(_k < _s.length-1) {
    for(i=_n-1;i>=0;i--) ret[i] = arguments.callee(`+t.join(",")+`,_s,_k+1);
    return ret;
}
`+i+`
for(i=_n-1;i!==-1;--i) {
    `+e+`
}
return ret;`,Function.apply(null,r)};numeric.pointwise2=function(t,e,i){typeof i>"u"&&(i="");var r=[],s,o=/\[i\]$/,a,l="",c=!1;for(s=0;s<t.length;s++)o.test(t[s])?(a=t[s].substring(0,t[s].length-3),l=a):a=t[s],a==="ret"&&(c=!0),r.push(a);return r[t.length]="var _n = "+l+`.length;
var i`+(c?"":", ret = Array(_n)")+`;
`+i+`
for(i=_n-1;i!==-1;--i) {
`+e+`
}
return ret;`,Function.apply(null,r)};numeric._biforeach=(function n(t,e,i,r,s){if(r===i.length-1){s(t,e);return}var o,a=i[r];for(o=a-1;o>=0;o--)n(typeof t=="object"?t[o]:t,typeof e=="object"?e[o]:e,i,r+1,s)});numeric._biforeach2=(function n(t,e,i,r,s){if(r===i.length-1)return s(t,e);var o,a=i[r],l=Array(a);for(o=a-1;o>=0;--o)l[o]=n(typeof t=="object"?t[o]:t,typeof e=="object"?e[o]:e,i,r+1,s);return l});numeric._foreach=(function n(t,e,i,r){if(i===e.length-1){r(t);return}var s,o=e[i];for(s=o-1;s>=0;s--)n(t[s],e,i+1,r)});numeric._foreach2=(function n(t,e,i,r){if(i===e.length-1)return r(t);var s,o=e[i],a=Array(o);for(s=o-1;s>=0;s--)a[s]=n(t[s],e,i+1,r);return a});numeric.ops2={add:"+",sub:"-",mul:"*",div:"/",mod:"%",and:"&&",or:"||",eq:"===",neq:"!==",lt:"<",gt:">",leq:"<=",geq:">=",band:"&",bor:"|",bxor:"^",lshift:"<<",rshift:">>",rrshift:">>>"};numeric.opseq={addeq:"+=",subeq:"-=",muleq:"*=",diveq:"/=",modeq:"%=",lshifteq:"<<=",rshifteq:">>=",rrshifteq:">>>=",bandeq:"&=",boreq:"|=",bxoreq:"^="};numeric.mathfuns=["abs","acos","asin","atan","ceil","cos","exp","floor","log","round","sin","sqrt","tan","isNaN","isFinite"];numeric.mathfuns2=["atan2","pow","max","min"];numeric.ops1={neg:"-",not:"!",bnot:"~",clone:""};numeric.mapreducers={any:["if(xi) return true;","var accum = false;"],all:["if(!xi) return false;","var accum = true;"],sum:["accum += xi;","var accum = 0;"],prod:["accum *= xi;","var accum = 1;"],norm2Squared:["accum += xi*xi;","var accum = 0;"],norminf:["accum = max(accum,abs(xi));","var accum = 0, max = Math.max, abs = Math.abs;"],norm1:["accum += abs(xi)","var accum = 0, abs = Math.abs;"],sup:["accum = max(accum,xi);","var accum = -Infinity, max = Math.max;"],inf:["accum = min(accum,xi);","var accum = Infinity, min = Math.min;"]};(function(){var n,t;for(n=0;n<numeric.mathfuns2.length;++n)t=numeric.mathfuns2[n],numeric.ops2[t]=t;for(n in numeric.ops2)if(numeric.ops2.hasOwnProperty(n)){t=numeric.ops2[n];var e,i,r="";numeric.myIndexOf.call(numeric.mathfuns2,n)!==-1?(r="var "+t+" = Math."+t+`;
`,e=function(s,o,a){return s+" = "+t+"("+o+","+a+")"},i=function(s,o){return s+" = "+t+"("+s+","+o+")"}):(e=function(s,o,a){return s+" = "+o+" "+t+" "+a},numeric.opseq.hasOwnProperty(n+"eq")?i=function(s,o){return s+" "+t+"= "+o}:i=function(s,o){return s+" = "+s+" "+t+" "+o}),numeric[n+"VV"]=numeric.pointwise2(["x[i]","y[i]"],e("ret[i]","x[i]","y[i]"),r),numeric[n+"SV"]=numeric.pointwise2(["x","y[i]"],e("ret[i]","x","y[i]"),r),numeric[n+"VS"]=numeric.pointwise2(["x[i]","y"],e("ret[i]","x[i]","y"),r),numeric[n]=Function(`var n = arguments.length, i, x = arguments[0], y;
var VV = numeric.`+n+"VV, VS = numeric."+n+"VS, SV = numeric."+n+`SV;
var dim = numeric.dim;
for(i=1;i!==n;++i) { 
  y = arguments[i];
  if(typeof x === "object") {
      if(typeof y === "object") x = numeric._biforeach2(x,y,dim(x),0,VV);
      else x = numeric._biforeach2(x,y,dim(x),0,VS);
  } else if(typeof y === "object") x = numeric._biforeach2(x,y,dim(y),0,SV);
  else `+i("x","y")+`
}
return x;
`),numeric[t]=numeric[n],numeric[n+"eqV"]=numeric.pointwise2(["ret[i]","x[i]"],i("ret[i]","x[i]"),r),numeric[n+"eqS"]=numeric.pointwise2(["ret[i]","x"],i("ret[i]","x"),r),numeric[n+"eq"]=Function(`var n = arguments.length, i, x = arguments[0], y;
var V = numeric.`+n+"eqV, S = numeric."+n+`eqS
var s = numeric.dim(x);
for(i=1;i!==n;++i) { 
  y = arguments[i];
  if(typeof y === "object") numeric._biforeach(x,y,s,0,V);
  else numeric._biforeach(x,y,s,0,S);
}
return x;
`)}for(n=0;n<numeric.mathfuns2.length;++n)t=numeric.mathfuns2[n],delete numeric.ops2[t];for(n=0;n<numeric.mathfuns.length;++n)t=numeric.mathfuns[n],numeric.ops1[t]=t;for(n in numeric.ops1)numeric.ops1.hasOwnProperty(n)&&(r="",t=numeric.ops1[n],numeric.myIndexOf.call(numeric.mathfuns,n)!==-1&&Math.hasOwnProperty(t)&&(r="var "+t+" = Math."+t+`;
`),numeric[n+"eqV"]=numeric.pointwise2(["ret[i]"],"ret[i] = "+t+"(ret[i]);",r),numeric[n+"eq"]=Function("x",'if(typeof x !== "object") return '+t+`x
var i;
var V = numeric.`+n+`eqV;
var s = numeric.dim(x);
numeric._foreach(x,s,0,V);
return x;
`),numeric[n+"V"]=numeric.pointwise2(["x[i]"],"ret[i] = "+t+"(x[i]);",r),numeric[n]=Function("x",'if(typeof x !== "object") return '+t+`(x)
var i;
var V = numeric.`+n+`V;
var s = numeric.dim(x);
return numeric._foreach2(x,s,0,V);
`));for(n=0;n<numeric.mathfuns.length;++n)t=numeric.mathfuns[n],delete numeric.ops1[t];for(n in numeric.mapreducers)numeric.mapreducers.hasOwnProperty(n)&&(t=numeric.mapreducers[n],numeric[n+"V"]=numeric.mapreduce2(t[0],t[1]),numeric[n]=Function("x","s","k",t[1]+`if(typeof x !== "object") {    xi = x;
`+t[0]+`;
    return accum;
}if(typeof s === "undefined") s = numeric.dim(x);
if(typeof k === "undefined") k = 0;
if(k === s.length-1) return numeric.`+n+`V(x);
var xi;
var n = x.length, i;
for(i=n-1;i!==-1;--i) {
   xi = arguments.callee(x[i]);
`+t[0]+`;
}
return accum;
`))})();numeric.truncVV=numeric.pointwise(["x[i]","y[i]"],"ret[i] = round(x[i]/y[i])*y[i];","var round = Math.round;");numeric.truncVS=numeric.pointwise(["x[i]","y"],"ret[i] = round(x[i]/y)*y;","var round = Math.round;");numeric.truncSV=numeric.pointwise(["x","y[i]"],"ret[i] = round(x/y[i])*y[i];","var round = Math.round;");numeric.trunc=function(t,e){return typeof t=="object"?typeof e=="object"?numeric.truncVV(t,e):numeric.truncVS(t,e):typeof e=="object"?numeric.truncSV(t,e):Math.round(t/e)*e};numeric.inv=function(b){var e=numeric.dim(b),i=Math.abs,r=e[0],s=e[1],o=numeric.clone(b),a,l,c=numeric.identity(r),h,u,f,p,m,b;for(p=0;p<s;++p){var v=-1,g=-1;for(f=p;f!==r;++f)m=i(o[f][p]),m>g&&(v=f,g=m);for(l=o[v],o[v]=o[p],o[p]=l,u=c[v],c[v]=c[p],c[p]=u,b=l[p],m=p;m!==s;++m)l[m]/=b;for(m=s-1;m!==-1;--m)u[m]/=b;for(f=r-1;f!==-1;--f)if(f!==p){for(a=o[f],h=c[f],b=a[p],m=p+1;m!==s;++m)a[m]-=l[m]*b;for(m=s-1;m>0;--m)h[m]-=u[m]*b,--m,h[m]-=u[m]*b;m===0&&(h[0]-=u[0]*b)}}return c};numeric.det=function(t){var e=numeric.dim(t);if(e.length!==2||e[0]!==e[1])throw new Error("numeric: det() only works on square matrices");var i=e[0],r=1,s,o,a,l=numeric.clone(t),c,h,u,f,p,m,b;for(o=0;o<i-1;o++){for(a=o,s=o+1;s<i;s++)Math.abs(l[s][o])>Math.abs(l[a][o])&&(a=s);for(a!==o&&(f=l[a],l[a]=l[o],l[o]=f,r*=-1),c=l[o],s=o+1;s<i;s++){for(h=l[s],u=h[o]/c[o],a=o+1;a<i-1;a+=2)p=a+1,h[a]-=c[a]*u,h[p]-=c[p]*u;a!==i&&(h[a]-=c[a]*u)}if(c[o]===0)return 0;r*=c[o]}return r*l[o][o]};numeric.transpose=function(t){var e,i,r=t.length,s=t[0].length,o=Array(s),a,l,c;for(i=0;i<s;i++)o[i]=Array(r);for(e=r-1;e>=1;e-=2){for(l=t[e],a=t[e-1],i=s-1;i>=1;--i)c=o[i],c[e]=l[i],c[e-1]=a[i],--i,c=o[i],c[e]=l[i],c[e-1]=a[i];i===0&&(c=o[0],c[e]=l[0],c[e-1]=a[0])}if(e===0){for(a=t[0],i=s-1;i>=1;--i)o[i][0]=a[i],--i,o[i][0]=a[i];i===0&&(o[0][0]=a[0])}return o};numeric.negtranspose=function(t){var e,i,r=t.length,s=t[0].length,o=Array(s),a,l,c;for(i=0;i<s;i++)o[i]=Array(r);for(e=r-1;e>=1;e-=2){for(l=t[e],a=t[e-1],i=s-1;i>=1;--i)c=o[i],c[e]=-l[i],c[e-1]=-a[i],--i,c=o[i],c[e]=-l[i],c[e-1]=-a[i];i===0&&(c=o[0],c[e]=-l[0],c[e-1]=-a[0])}if(e===0){for(a=t[0],i=s-1;i>=1;--i)o[i][0]=-a[i],--i,o[i][0]=-a[i];i===0&&(o[0][0]=-a[0])}return o};numeric._random=function n(t,e){var i,r=t[e],s=Array(r),o;if(e===t.length-1){for(o=Math.random,i=r-1;i>=1;i-=2)s[i]=o(),s[i-1]=o();return i===0&&(s[0]=o()),s}for(i=r-1;i>=0;i--)s[i]=n(t,e+1);return s};numeric.random=function(t){return numeric._random(t,0)};numeric.norm2=function(t){return Math.sqrt(numeric.norm2Squared(t))};numeric.linspace=function(t,e,i){if(typeof i>"u"&&(i=Math.max(Math.round(e-t)+1,1)),i<2)return i===1?[t]:[];var r,s=Array(i);for(i--,r=i;r>=0;r--)s[r]=(r*e+(i-r)*t)/i;return s};numeric.getBlock=function(t,e,i){var r=numeric.dim(t);function s(o,a){var l,c=e[a],h=i[a]-c,u=Array(h);if(a===r.length-1){for(l=h;l>=0;l--)u[l]=o[l+c];return u}for(l=h;l>=0;l--)u[l]=s(o[l+c],a+1);return u}return s(t,0)};numeric.setBlock=function(t,e,i,r){var s=numeric.dim(t);function o(a,l,c){var h,u=e[c],f=i[c]-u;if(c===s.length-1)for(h=f;h>=0;h--)a[h+u]=l[h];for(h=f;h>=0;h--)o(a[h+u],l[h],c+1)}return o(t,r,0),t};numeric.getRange=function(t,e,i){var r=e.length,s=i.length,o,a,l=Array(r),c,h;for(o=r-1;o!==-1;--o)for(l[o]=Array(s),c=l[o],h=t[e[o]],a=s-1;a!==-1;--a)c[a]=h[i[a]];return l};numeric.blockMatrix=function(t){var e=numeric.dim(t);if(e.length<4)return numeric.blockMatrix([t]);var i=e[0],r=e[1],s,o,a,l,c;for(s=0,o=0,a=0;a<i;++a)s+=t[a][0].length;for(l=0;l<r;++l)o+=t[0][l][0].length;var h=Array(s);for(a=0;a<s;++a)h[a]=Array(o);var u=0,f,p,m,b,v;for(a=0;a<i;++a){for(f=o,l=r-1;l!==-1;--l)for(c=t[a][l],f-=c[0].length,m=c.length-1;m!==-1;--m)for(v=c[m],p=h[u+m],b=v.length-1;b!==-1;--b)p[f+b]=v[b];u+=t[a][0].length}return h};numeric.tensor=function(t,e){if(typeof t=="number"||typeof e=="number")return numeric.mul(t,e);var i=numeric.dim(t),r=numeric.dim(e);if(i.length!==1||r.length!==1)throw new Error("numeric: tensor product is only defined for vectors");var s=i[0],o=r[0],a=Array(s),l,c,h,u;for(c=s-1;c>=0;c--){for(l=Array(o),u=t[c],h=o-1;h>=3;--h)l[h]=u*e[h],--h,l[h]=u*e[h],--h,l[h]=u*e[h],--h,l[h]=u*e[h];for(;h>=0;)l[h]=u*e[h],--h;a[c]=l}return a};numeric.T=function(t,e){this.x=t,this.y=e};numeric.t=function(t,e){return new numeric.T(t,e)};numeric.Tbinop=function(t,e,i,r,s){var o=numeric.indexOf;if(typeof s!="string"){var a;s="";for(a in numeric)numeric.hasOwnProperty(a)&&(t.indexOf(a)>=0||e.indexOf(a)>=0||i.indexOf(a)>=0||r.indexOf(a)>=0)&&a.length>1&&(s+="var "+a+" = numeric."+a+`;
`)}return Function(["y"],`var x = this;
if(!(y instanceof numeric.T)) { y = new numeric.T(y); }
`+s+`
if(x.y) {  if(y.y) {    return new numeric.T(`+r+`);
  }
  return new numeric.T(`+i+`);
}
if(y.y) {
  return new numeric.T(`+e+`);
}
return new numeric.T(`+t+`);
`)};numeric.T.prototype.add=numeric.Tbinop("add(x.x,y.x)","add(x.x,y.x),y.y","add(x.x,y.x),x.y","add(x.x,y.x),add(x.y,y.y)");numeric.T.prototype.sub=numeric.Tbinop("sub(x.x,y.x)","sub(x.x,y.x),neg(y.y)","sub(x.x,y.x),x.y","sub(x.x,y.x),sub(x.y,y.y)");numeric.T.prototype.mul=numeric.Tbinop("mul(x.x,y.x)","mul(x.x,y.x),mul(x.x,y.y)","mul(x.x,y.x),mul(x.y,y.x)","sub(mul(x.x,y.x),mul(x.y,y.y)),add(mul(x.x,y.y),mul(x.y,y.x))");numeric.T.prototype.reciprocal=function(){var t=numeric.mul,e=numeric.div;if(this.y){var i=numeric.add(t(this.x,this.x),t(this.y,this.y));return new numeric.T(e(this.x,i),e(numeric.neg(this.y),i))}return new T(e(1,this.x))};numeric.T.prototype.div=function(t){if(t instanceof numeric.T||(t=new numeric.T(t)),t.y)return this.mul(t.reciprocal());var e=numeric.div;return this.y?new numeric.T(e(this.x,t.x),e(this.y,t.x)):new numeric.T(e(this.x,t.x))};numeric.T.prototype.dot=numeric.Tbinop("dot(x.x,y.x)","dot(x.x,y.x),dot(x.x,y.y)","dot(x.x,y.x),dot(x.y,y.x)","sub(dot(x.x,y.x),dot(x.y,y.y)),add(dot(x.x,y.y),dot(x.y,y.x))");numeric.T.prototype.transpose=function(){var t=numeric.transpose,e=this.x,i=this.y;return i?new numeric.T(t(e),t(i)):new numeric.T(t(e))};numeric.T.prototype.transjugate=function(){var t=numeric.transpose,e=this.x,i=this.y;return i?new numeric.T(t(e),numeric.negtranspose(i)):new numeric.T(t(e))};numeric.Tunop=function(t,e,i){return typeof i!="string"&&(i=""),Function(`var x = this;
`+i+`
if(x.y) {  `+e+`;
}
`+t+`;
`)};numeric.T.prototype.exp=numeric.Tunop("return new numeric.T(ex)","return new numeric.T(mul(cos(x.y),ex),mul(sin(x.y),ex))","var ex = numeric.exp(x.x), cos = numeric.cos, sin = numeric.sin, mul = numeric.mul;");numeric.T.prototype.conj=numeric.Tunop("return new numeric.T(x.x);","return new numeric.T(x.x,numeric.neg(x.y));");numeric.T.prototype.neg=numeric.Tunop("return new numeric.T(neg(x.x));","return new numeric.T(neg(x.x),neg(x.y));","var neg = numeric.neg;");numeric.T.prototype.sin=numeric.Tunop("return new numeric.T(numeric.sin(x.x))","return x.exp().sub(x.neg().exp()).div(new numeric.T(0,2));");numeric.T.prototype.cos=numeric.Tunop("return new numeric.T(numeric.cos(x.x))","return x.exp().add(x.neg().exp()).div(2);");numeric.T.prototype.abs=numeric.Tunop("return new numeric.T(numeric.abs(x.x));","return new numeric.T(numeric.sqrt(numeric.add(mul(x.x,x.x),mul(x.y,x.y))));","var mul = numeric.mul;");numeric.T.prototype.log=numeric.Tunop("return new numeric.T(numeric.log(x.x));",`var theta = new numeric.T(numeric.atan2(x.y,x.x)), r = x.abs();
return new numeric.T(numeric.log(r.x),theta.x);`);numeric.T.prototype.norm2=numeric.Tunop("return numeric.norm2(x.x);",`var f = numeric.norm2Squared;
return Math.sqrt(f(x.x)+f(x.y));`);numeric.T.prototype.inv=function(){var t=this;if(typeof t.y>"u")return new numeric.T(numeric.inv(t.x));var e=t.x.length,b,v,g,i=numeric.identity(e),r=numeric.rep([e,e],0),s=numeric.clone(t.x),o=numeric.clone(t.y),a,l,c,h,u,f,p,m,b,v,g,y,P,S,D,w,F,d;for(b=0;b<e;b++){for(S=s[b][b],D=o[b][b],y=S*S+D*D,g=b,v=b+1;v<e;v++)S=s[v][b],D=o[v][b],P=S*S+D*D,P>y&&(g=v,y=P);for(g!==b&&(d=s[b],s[b]=s[g],s[g]=d,d=o[b],o[b]=o[g],o[g]=d,d=i[b],i[b]=i[g],i[g]=d,d=r[b],r[b]=r[g],r[g]=d),a=s[b],l=o[b],u=i[b],f=r[b],S=a[b],D=l[b],v=b+1;v<e;v++)w=a[v],F=l[v],a[v]=(w*S+F*D)/y,l[v]=(F*S-w*D)/y;for(v=0;v<e;v++)w=u[v],F=f[v],u[v]=(w*S+F*D)/y,f[v]=(F*S-w*D)/y;for(v=b+1;v<e;v++){for(c=s[v],h=o[v],p=i[v],m=r[v],S=c[b],D=h[b],g=b+1;g<e;g++)w=a[g],F=l[g],c[g]-=w*S-F*D,h[g]-=F*S+w*D;for(g=0;g<e;g++)w=u[g],F=f[g],p[g]-=w*S-F*D,m[g]-=F*S+w*D}}for(b=e-1;b>0;b--)for(u=i[b],f=r[b],v=b-1;v>=0;v--)for(p=i[v],m=r[v],S=s[v][b],D=o[v][b],g=e-1;g>=0;g--)w=u[g],F=f[g],p[g]-=S*w-D*F,m[g]-=S*F+D*w;return new numeric.T(i,r)};numeric.T.prototype.get=function(t){var e=this.x,i=this.y,r=0,s,o=t.length;if(i){for(;r<o;)s=t[r],e=e[s],i=i[s],r++;return new numeric.T(e,i)}for(;r<o;)s=t[r],e=e[s],r++;return new numeric.T(e)};numeric.T.prototype.set=function(t,e){var i=this.x,r=this.y,s=0,o,a=t.length,l=e.x,c=e.y;if(a===0)return c?this.y=c:r&&(this.y=void 0),this.x=i,this;if(c){for(r||(r=numeric.rep(numeric.dim(i),0),this.y=r);s<a-1;)o=t[s],i=i[o],r=r[o],s++;return o=t[s],i[o]=l,r[o]=c,this}if(r){for(;s<a-1;)o=t[s],i=i[o],r=r[o],s++;return o=t[s],i[o]=l,l instanceof Array?r[o]=numeric.rep(numeric.dim(l),0):r[o]=0,this}for(;s<a-1;)o=t[s],i=i[o],s++;return o=t[s],i[o]=l,this};numeric.T.prototype.getRows=function(t,e){var i=e-t+1,r,s=Array(i),o,a=this.x,l=this.y;for(r=t;r<=e;r++)s[r-t]=a[r];if(l){for(o=Array(i),r=t;r<=e;r++)o[r-t]=l[r];return new numeric.T(s,o)}return new numeric.T(s)};numeric.T.prototype.setRows=function(t,e,i){var r,s=this.x,o=this.y,a=i.x,l=i.y;for(r=t;r<=e;r++)s[r]=a[r-t];if(l)for(o||(o=numeric.rep(numeric.dim(s),0),this.y=o),r=t;r<=e;r++)o[r]=l[r-t];else if(o)for(r=t;r<=e;r++)o[r]=numeric.rep([a[r-t].length],0);return this};numeric.T.prototype.getRow=function(t){var e=this.x,i=this.y;return i?new numeric.T(e[t],i[t]):new numeric.T(e[t])};numeric.T.prototype.setRow=function(t,e){var i=this.x,r=this.y,s=e.x,o=e.y;return i[t]=s,o?(r||(r=numeric.rep(numeric.dim(i),0),this.y=r),r[t]=o):r&&(r=numeric.rep([s.length],0)),this};numeric.T.prototype.getBlock=function(t,e){var i=this.x,r=this.y,s=numeric.getBlock;return r?new numeric.T(s(i,t,e),s(r,t,e)):new numeric.T(s(i,t,e))};numeric.T.prototype.setBlock=function(t,e,i){i instanceof numeric.T||(i=new numeric.T(i));var r=this.x,s=this.y,o=numeric.setBlock,a=i.x,l=i.y;if(l)return s||(this.y=numeric.rep(numeric.dim(this),0),s=this.y),o(r,t,e,a),o(s,t,e,l),this;o(r,t,e,a),s&&o(s,t,e,numeric.rep(numeric.dim(a),0))};numeric.T.rep=function(t,e){var i=numeric.T;e instanceof i||(e=new i(e));var r=e.x,s=e.y,o=numeric.rep;return s?new i(o(t,r),o(t,s)):new i(o(t,r))};numeric.T.diag=function(t){t instanceof numeric.T||(t=new numeric.T(t));var e=t.x,i=t.y,r=numeric.diag;return i?new numeric.T(r(e),r(i)):new numeric.T(r(e))};numeric.T.eig=function(){if(this.y)throw new Error("eig: not implemented for complex matrices.");return numeric.eig(this.x)};numeric.T.identity=function(t){return new numeric.T(numeric.identity(t))};numeric.T.prototype.getDiag=function(){var t=numeric,e=this.x,i=this.y;return i?new t.T(t.getDiag(e),t.getDiag(i)):new t.T(t.getDiag(e))};numeric.house=function(t){var e=numeric.clone(t),i=t[0]>=0?1:-1,r=i*numeric.norm2(t);e[0]+=r;var s=numeric.norm2(e);if(s===0)throw new Error("eig: internal error");return numeric.div(e,s)};numeric.toUpperHessenberg=function(t){var e=numeric.dim(t);if(e.length!==2||e[0]!==e[1])throw new Error("numeric: toUpperHessenberg() only works on square matrices");var i=e[0],r,s,o,a,l,c=numeric.clone(t),h,u,f,p,m=numeric.identity(i),b;for(s=0;s<i-2;s++){for(a=Array(i-s-1),r=s+1;r<i;r++)a[r-s-1]=c[r][s];if(numeric.norm2(a)>0){for(l=numeric.house(a),h=numeric.getBlock(c,[s+1,s],[i-1,i-1]),u=numeric.tensor(l,numeric.dot(l,h)),r=s+1;r<i;r++)for(f=c[r],p=u[r-s-1],o=s;o<i;o++)f[o]-=2*p[o-s];for(h=numeric.getBlock(c,[0,s+1],[i-1,i-1]),u=numeric.tensor(numeric.dot(h,l),l),r=0;r<i;r++)for(f=c[r],p=u[r],o=s+1;o<i;o++)f[o]-=2*p[o-s-1];for(h=Array(i-s-1),r=s+1;r<i;r++)h[r-s-1]=m[r];for(u=numeric.tensor(l,numeric.dot(l,h)),r=s+1;r<i;r++)for(b=m[r],p=u[r-s-1],o=0;o<i;o++)b[o]-=2*p[o]}}return{H:c,Q:m}};numeric.epsilon=2220446049250313e-31;numeric.QRFrancis=function(n,t){typeof t>"u"&&(t=1e4),n=numeric.clone(n);var e=numeric.clone(n),i=numeric.dim(n),r=i[0],s,o,a,l,c,h,u,f,p,m=numeric.identity(r),b,v,g,y,P,S,D,w,F;if(r<3)return{Q:m,B:[[0,r-1]]};var d=numeric.epsilon;for(F=0;F<t;F++){for(D=0;D<r-1;D++)if(Math.abs(n[D+1][D])<d*(Math.abs(n[D][D])+Math.abs(n[D+1][D+1]))){var x=numeric.QRFrancis(numeric.getBlock(n,[0,0],[D,D]),t),_=numeric.QRFrancis(numeric.getBlock(n,[D+1,D+1],[r-1,r-1]),t);for(g=Array(D+1),S=0;S<=D;S++)g[S]=m[S];for(y=numeric.dot(x.Q,g),S=0;S<=D;S++)m[S]=y[S];for(g=Array(r-D-1),S=D+1;S<r;S++)g[S-D-1]=m[S];for(y=numeric.dot(_.Q,g),S=D+1;S<r;S++)m[S]=y[S-D-1];return{Q:m,B:x.B.concat(numeric.add(_.B,D+1))}}if(a=n[r-2][r-2],l=n[r-2][r-1],c=n[r-1][r-2],h=n[r-1][r-1],f=a+h,u=a*h-l*c,p=numeric.getBlock(n,[0,0],[2,2]),f*f>=4*u){var M,E;M=.5*(f+Math.sqrt(f*f-4*u)),E=.5*(f-Math.sqrt(f*f-4*u)),p=numeric.add(numeric.sub(numeric.dot(p,p),numeric.mul(p,M+E)),numeric.diag(numeric.rep([3],M*E)))}else p=numeric.add(numeric.sub(numeric.dot(p,p),numeric.mul(p,f)),numeric.diag(numeric.rep([3],u)));for(s=[p[0][0],p[1][0],p[2][0]],o=numeric.house(s),g=[n[0],n[1],n[2]],y=numeric.tensor(o,numeric.dot(o,g)),S=0;S<3;S++)for(v=n[S],P=y[S],w=0;w<r;w++)v[w]-=2*P[w];for(g=numeric.getBlock(n,[0,0],[r-1,2]),y=numeric.tensor(numeric.dot(g,o),o),S=0;S<r;S++)for(v=n[S],P=y[S],w=0;w<3;w++)v[w]-=2*P[w];for(g=[m[0],m[1],m[2]],y=numeric.tensor(o,numeric.dot(o,g)),S=0;S<3;S++)for(b=m[S],P=y[S],w=0;w<r;w++)b[w]-=2*P[w];var R;for(D=0;D<r-2;D++){for(w=D;w<=D+1;w++)if(Math.abs(n[w+1][w])<d*(Math.abs(n[w][w])+Math.abs(n[w+1][w+1]))){var x=numeric.QRFrancis(numeric.getBlock(n,[0,0],[w,w]),t),_=numeric.QRFrancis(numeric.getBlock(n,[w+1,w+1],[r-1,r-1]),t);for(g=Array(w+1),S=0;S<=w;S++)g[S]=m[S];for(y=numeric.dot(x.Q,g),S=0;S<=w;S++)m[S]=y[S];for(g=Array(r-w-1),S=w+1;S<r;S++)g[S-w-1]=m[S];for(y=numeric.dot(_.Q,g),S=w+1;S<r;S++)m[S]=y[S-w-1];return{Q:m,B:x.B.concat(numeric.add(_.B,w+1))}}for(R=Math.min(r-1,D+3),s=Array(R-D),S=D+1;S<=R;S++)s[S-D-1]=n[S][D];for(o=numeric.house(s),g=numeric.getBlock(n,[D+1,D],[R,r-1]),y=numeric.tensor(o,numeric.dot(o,g)),S=D+1;S<=R;S++)for(v=n[S],P=y[S-D-1],w=D;w<r;w++)v[w]-=2*P[w-D];for(g=numeric.getBlock(n,[0,D+1],[r-1,R]),y=numeric.tensor(numeric.dot(g,o),o),S=0;S<r;S++)for(v=n[S],P=y[S],w=D+1;w<=R;w++)v[w]-=2*P[w-D-1];for(g=Array(R-D),S=D+1;S<=R;S++)g[S-D-1]=m[S];for(y=numeric.tensor(o,numeric.dot(o,g)),S=D+1;S<=R;S++)for(b=m[S],P=y[S-D-1],w=0;w<r;w++)b[w]-=2*P[w]}}throw new Error("numeric: eigenvalue iteration does not converge -- increase maxiter?")};numeric.eig=function(t,e){var i=numeric.toUpperHessenberg(t),r=numeric.QRFrancis(i.H,e),s=numeric.T,L=t.length,o,a,l=!1,c=r.B,h=numeric.dot(r.Q,numeric.dot(i.H,numeric.transpose(r.Q))),u=new s(numeric.dot(r.Q,i.Q)),f,p=c.length,m,b,v,g,y,P,S,D,w,F,d,x,_,M,E=Math.sqrt;for(a=0;a<p;a++)if(o=c[a][0],o!==c[a][1]){if(m=o+1,b=h[o][o],v=h[o][m],g=h[m][o],y=h[m][m],v===0&&g===0)continue;P=-b-y,S=b*y-v*g,D=P*P-4*S,D>=0?(P<0?w=-.5*(P-E(D)):w=-.5*(P+E(D)),_=(b-w)*(b-w)+v*v,M=g*g+(y-w)*(y-w),_>M?(_=E(_),d=(b-w)/_,x=v/_):(M=E(M),d=g/M,x=(y-w)/M),f=new s([[x,-d],[d,x]]),u.setRows(o,m,f.dot(u.getRows(o,m)))):(w=-.5*P,F=.5*E(-D),_=(b-w)*(b-w)+v*v,M=g*g+(y-w)*(y-w),_>M?(_=E(_+F*F),d=(b-w)/_,x=v/_,w=0,F/=_):(M=E(M+F*F),d=g/M,x=(y-w)/M,w=F/M,F=0),f=new s([[x,-d],[d,x]],[[w,F],[F,-w]]),u.setRows(o,m,f.dot(u.getRows(o,m))))}var R=u.dot(t).dot(u.transjugate()),L=t.length,I=numeric.T.identity(L);for(m=0;m<L;m++)if(m>0)for(a=m-1;a>=0;a--){var N=R.get([a,a]),O=R.get([m,m]);if(numeric.neq(N.x,O.x)||numeric.neq(N.y,O.y))w=R.getRow(a).getBlock([a],[m-1]),F=I.getRow(m).getBlock([a],[m-1]),I.set([m,a],R.get([a,m]).neg().sub(w.dot(F)).div(N.sub(O)));else{I.setRow(m,I.getRow(a));continue}}for(m=0;m<L;m++)w=I.getRow(m),I.setRow(m,w.div(w.norm2()));return I=I.transpose(),I=u.transjugate().dot(I),{lambda:R.getDiag(),E:I}};numeric.ccsSparse=function(t){var e=t.length,a,i,r,s,o=[];for(r=e-1;r!==-1;--r){i=t[r];for(s in i){for(s=parseInt(s);s>=o.length;)o[o.length]=0;i[s]!==0&&o[s]++}}var a=o.length,l=Array(a+1);for(l[0]=0,r=0;r<a;++r)l[r+1]=l[r]+o[r];var c=Array(l[a]),h=Array(l[a]);for(r=e-1;r!==-1;--r){i=t[r];for(s in i)i[s]!==0&&(o[s]--,c[l[s]+o[s]]=r,h[l[s]+o[s]]=i[s])}return[l,c,h]};numeric.ccsFull=function(t){var e=t[0],i=t[1],r=t[2],s=numeric.ccsDim(t),o=s[0],a=s[1],l,c,h,u,f,p=numeric.rep([o,a],0);for(l=0;l<a;l++)for(h=e[l],u=e[l+1],c=h;c<u;++c)p[i[c]][l]=r[c];return p};numeric.ccsTSolve=function(t,e,i,r,s){var o=t[0],a=t[1],l=t[2],c=o.length-1,h=Math.max,u=0;typeof r>"u"&&(i=numeric.rep([c],0)),typeof r>"u"&&(r=numeric.linspace(0,i.length-1)),typeof s>"u"&&(s=[]);function f(w){var F;if(i[w]===0){for(i[w]=1,F=o[w];F<o[w+1];++F)f(a[F]);s[u]=w,++u}}var p,m,b,v,g,y,P,S,D;for(p=r.length-1;p!==-1;--p)f(r[p]);for(s.length=u,p=s.length-1;p!==-1;--p)i[s[p]]=0;for(p=r.length-1;p!==-1;--p)m=r[p],i[m]=e[m];for(p=s.length-1;p!==-1;--p){for(m=s[p],b=o[m],v=h(o[m+1],b),g=b;g!==v;++g)if(a[g]===m){i[m]/=l[g];break}for(D=i[m],g=b;g!==v;++g)y=a[g],y!==m&&(i[y]-=D*l[g])}return i};numeric.ccsDFS=function(t){this.k=Array(t),this.k1=Array(t),this.j=Array(t)};numeric.ccsDFS.prototype.dfs=function(t,e,i,r,s,o){var a=0,l,c=s.length,h=this.k,u=this.k1,f=this.j,p,m;if(r[t]===0)for(r[t]=1,f[0]=t,h[0]=p=e[t],u[0]=m=e[t+1];;)if(p>=m){if(s[c]=f[a],a===0)return;++c,--a,p=h[a],m=u[a]}else l=o[i[p]],r[l]===0?(r[l]=1,h[a]=p,++a,f[a]=l,p=e[l],u[a]=m=e[l+1]):++p};numeric.ccsLPSolve=function(t,e,i,r,s,o,a){var l=t[0],c=t[1],h=t[2],u=l.length-1,f=0,p=e[0],m=e[1],b=e[2],v,g,y,P,S,D,w,F,d,x,_,M;for(g=p[s],y=p[s+1],r.length=0,v=g;v<y;++v)a.dfs(o[m[v]],l,c,i,r,o);for(v=r.length-1;v!==-1;--v)i[r[v]]=0;for(v=g;v!==y;++v)P=o[m[v]],i[P]=b[v];for(v=r.length-1;v!==-1;--v){for(P=r[v],D=l[P],w=l[P+1],F=D;F<w;++F)if(o[c[F]]===P){i[P]/=h[F];break}for(M=i[P],F=D;F<w;++F)d=o[c[F]],d!==P&&(i[d]-=M*h[F])}return i};numeric.ccsLUP1=function(t,e){var i=t[0].length-1,r=[numeric.rep([i+1],0),[],[]],s=[numeric.rep([i+1],0),[],[]],o=r[0],a=r[1],l=r[2],c=s[0],h=s[1],u=s[2],f=numeric.rep([i],0),p=numeric.rep([i],0),m,b,v,g,y,P,S,D,w,F,d=numeric.ccsLPSolve,x=Math.max,_=Math.abs,M=numeric.linspace(0,i-1),E=numeric.linspace(0,i-1),R=new numeric.ccsDFS(i);for(typeof e>"u"&&(e=1),m=0;m<i;++m){for(d(r,t,f,p,m,E,R),P=-1,S=-1,b=p.length-1;b!==-1;--b)v=p[b],!(v<=m)&&(D=_(f[v]),D>P&&(S=v,P=D));for(_(f[m])<e*P&&(b=M[m],P=M[S],M[m]=P,E[P]=m,M[S]=b,E[b]=S,P=f[m],f[m]=f[S],f[S]=P),P=o[m],S=c[m],w=f[m],a[P]=M[m],l[P]=1,++P,b=p.length-1;b!==-1;--b)v=p[b],D=f[v],p[b]=0,f[v]=0,v<=m?(h[S]=v,u[S]=D,++S):(a[P]=M[v],l[P]=D/w,++P);o[m+1]=P,c[m+1]=S}for(b=a.length-1;b!==-1;--b)a[b]=E[a[b]];return{L:r,U:s,P:M,Pinv:E}};numeric.ccsDFS0=function(t){this.k=Array(t),this.k1=Array(t),this.j=Array(t)};numeric.ccsDFS0.prototype.dfs=function(t,e,i,r,s,o,a){var l=0,c,h=s.length,u=this.k,f=this.k1,p=this.j,m,b;if(r[t]===0)for(r[t]=1,p[0]=t,u[0]=m=e[o[t]],f[0]=b=e[o[t]+1];;){if(isNaN(m))throw new Error("Ow!");if(m>=b){if(s[h]=o[p[l]],l===0)return;++h,--l,m=u[l],b=f[l]}else c=i[m],r[c]===0?(r[c]=1,u[l]=m,++l,p[l]=c,c=o[c],m=e[c],f[l]=b=e[c+1]):++m}};numeric.ccsLPSolve0=function(t,e,i,r,s,o,a,l){var c=t[0],h=t[1],u=t[2],f=c.length-1,p=0,m=e[0],b=e[1],v=e[2],g,y,P,S,D,w,F,d,x,_,M,E;for(y=m[s],P=m[s+1],r.length=0,g=y;g<P;++g)l.dfs(b[g],c,h,i,r,o,a);for(g=r.length-1;g!==-1;--g)S=r[g],i[a[S]]=0;for(g=y;g!==P;++g)S=b[g],i[S]=v[g];for(g=r.length-1;g!==-1;--g){for(S=r[g],x=a[S],w=c[S],F=c[S+1],d=w;d<F;++d)if(h[d]===x){i[x]/=u[d];break}for(E=i[x],d=w;d<F;++d)i[h[d]]-=E*u[d];i[x]=E}};numeric.ccsLUP0=function(t,e){var i=t[0].length-1,r=[numeric.rep([i+1],0),[],[]],s=[numeric.rep([i+1],0),[],[]],o=r[0],a=r[1],l=r[2],c=s[0],h=s[1],u=s[2],f=numeric.rep([i],0),p=numeric.rep([i],0),m,b,v,g,y,P,S,D,w,F,d=numeric.ccsLPSolve0,x=Math.max,_=Math.abs,M=numeric.linspace(0,i-1),E=numeric.linspace(0,i-1),R=new numeric.ccsDFS0(i);for(typeof e>"u"&&(e=1),m=0;m<i;++m){for(d(r,t,f,p,m,E,M,R),P=-1,S=-1,b=p.length-1;b!==-1;--b)v=p[b],!(v<=m)&&(D=_(f[M[v]]),D>P&&(S=v,P=D));for(_(f[M[m]])<e*P&&(b=M[m],P=M[S],M[m]=P,E[P]=m,M[S]=b,E[b]=S),P=o[m],S=c[m],w=f[M[m]],a[P]=M[m],l[P]=1,++P,b=p.length-1;b!==-1;--b)v=p[b],D=f[M[v]],p[b]=0,f[M[v]]=0,v<=m?(h[S]=v,u[S]=D,++S):(a[P]=M[v],l[P]=D/w,++P);o[m+1]=P,c[m+1]=S}for(b=a.length-1;b!==-1;--b)a[b]=E[a[b]];return{L:r,U:s,P:M,Pinv:E}};numeric.ccsLUP=numeric.ccsLUP0;numeric.ccsDim=function(t){return[numeric.sup(t[1])+1,t[0].length-1]};numeric.ccsGetBlock=function(t,e,i){var r=numeric.ccsDim(t),s=r[0],o=r[1];typeof e>"u"?e=numeric.linspace(0,s-1):typeof e=="number"&&(e=[e]),typeof i>"u"?i=numeric.linspace(0,o-1):typeof i=="number"&&(i=[i]);var a,l,c,h=e.length,u,f=i.length,p,m,b,v=numeric.rep([o],0),g=[],y=[],P=[v,g,y],S=t[0],D=t[1],w=t[2],F=numeric.rep([s],0),d=0,x=numeric.rep([s],0);for(u=0;u<f;++u){m=i[u];var _=S[m],M=S[m+1];for(a=_;a<M;++a)p=D[a],x[p]=1,F[p]=w[a];for(a=0;a<h;++a)b=e[a],x[b]&&(g[d]=a,y[d]=F[e[a]],++d);for(a=_;a<M;++a)p=D[a],x[p]=0;v[u+1]=d}return P};numeric.ccsDot=function(t,e){var i=t[0],r=t[1],s=t[2],o=e[0],a=e[1],l=e[2],c=numeric.ccsDim(t),h=numeric.ccsDim(e),u=c[0],f=c[1],p=h[1],m=numeric.rep([u],0),b=numeric.rep([u],0),v=Array(u),g=numeric.rep([p],0),y=[],P=[],S=[g,y,P],D,w,F,d,x,_,M,E,R,L,I;for(F=0;F!==p;++F){for(d=o[F],x=o[F+1],R=0,w=d;w<x;++w)for(L=a[w],I=l[w],_=i[L],M=i[L+1],D=_;D<M;++D)E=r[D],b[E]===0&&(v[R]=E,b[E]=1,R=R+1),m[E]=m[E]+s[D]*I;for(d=g[F],x=d+R,g[F+1]=x,w=R-1;w!==-1;--w)I=d+w,D=v[w],y[I]=D,P[I]=m[D],b[D]=0,m[D]=0;g[F+1]=g[F]+R}return S};numeric.ccsLUPSolve=function(t,e){var i=t.L,r=t.U,s=t.P,o=e[0],a=!1;typeof o!="object"&&(e=[[0,e.length],numeric.linspace(0,e.length-1),e],o=e[0],a=!0);var l=e[1],c=e[2],h=i[0].length-1,u=o.length-1,f=numeric.rep([h],0),p=Array(h),m=numeric.rep([h],0),b=Array(h),v=numeric.rep([u+1],0),g=[],y=[],P=numeric.ccsTSolve,S,D,w,F,d,x,_=0;for(S=0;S<u;++S){for(d=0,w=o[S],F=o[S+1],D=w;D<F;++D)x=t.Pinv[l[D]],b[d]=x,m[x]=c[D],++d;for(b.length=d,P(i,m,f,b,p),D=b.length-1;D!==-1;--D)m[b[D]]=0;if(P(r,f,m,p,b),a)return m;for(D=p.length-1;D!==-1;--D)f[p[D]]=0;for(D=b.length-1;D!==-1;--D)x=b[D],g[_]=x,y[_]=m[x],m[x]=0,++_;v[S+1]=_}return[v,g,y]};numeric.ccsbinop=function(t,e){return typeof e>"u"&&(e=""),Function("X","Y",`var Xi = X[0], Xj = X[1], Xv = X[2];
var Yi = Y[0], Yj = Y[1], Yv = Y[2];
var n = Xi.length-1,m = Math.max(numeric.sup(Xj),numeric.sup(Yj))+1;
var Zi = numeric.rep([n+1],0), Zj = [], Zv = [];
var x = numeric.rep([m],0),y = numeric.rep([m],0);
var xk,yk,zk;
var i,j,j0,j1,k,p=0;
`+e+`for(i=0;i<n;++i) {
  j0 = Xi[i]; j1 = Xi[i+1];
  for(j=j0;j!==j1;++j) {
    k = Xj[j];
    x[k] = 1;
    Zj[p] = k;
    ++p;
  }
  j0 = Yi[i]; j1 = Yi[i+1];
  for(j=j0;j!==j1;++j) {
    k = Yj[j];
    y[k] = Yv[j];
    if(x[k] === 0) {
      Zj[p] = k;
      ++p;
    }
  }
  Zi[i+1] = p;
  j0 = Xi[i]; j1 = Xi[i+1];
  for(j=j0;j!==j1;++j) x[Xj[j]] = Xv[j];
  j0 = Zi[i]; j1 = Zi[i+1];
  for(j=j0;j!==j1;++j) {
    k = Zj[j];
    xk = x[k];
    yk = y[k];
`+t+`
    Zv[j] = zk;
  }
  j0 = Xi[i]; j1 = Xi[i+1];
  for(j=j0;j!==j1;++j) x[Xj[j]] = 0;
  j0 = Yi[i]; j1 = Yi[i+1];
  for(j=j0;j!==j1;++j) y[Yj[j]] = 0;
}
return [Zi,Zj,Zv];`)};(function(){var k,A,B,C;for(k in numeric.ops2)isFinite(eval("1"+numeric.ops2[k]+"0"))?A="[Y[0],Y[1],numeric."+k+"(X,Y[2])]":A="NaN",isFinite(eval("0"+numeric.ops2[k]+"1"))?B="[X[0],X[1],numeric."+k+"(X[2],Y)]":B="NaN",isFinite(eval("1"+numeric.ops2[k]+"0"))&&isFinite(eval("0"+numeric.ops2[k]+"1"))?C="numeric.ccs"+k+"MM(X,Y)":C="NaN",numeric["ccs"+k+"MM"]=numeric.ccsbinop("zk = xk "+numeric.ops2[k]+"yk;"),numeric["ccs"+k]=Function("X","Y",'if(typeof X === "number") return '+A+`;
if(typeof Y === "number") return `+B+`;
return `+C+`;
`)})();numeric.ccsScatter=function n(t){var e=t[0],i=t[1],r=t[2],s=numeric.sup(i)+1,o=e.length,a=numeric.rep([s],0),l=Array(o),c=Array(o),h=numeric.rep([s],0),u;for(u=0;u<o;++u)h[i[u]]++;for(u=0;u<s;++u)a[u+1]=a[u]+h[u];var f=a.slice(0),p,m;for(u=0;u<o;++u)m=i[u],p=f[m],l[p]=e[u],c[p]=r[u],f[m]=f[m]+1;return[a,l,c]};numeric.ccsGather=function n(t){var e=t[0],i=t[1],r=t[2],s=e.length-1,o=i.length,a=Array(o),l=Array(o),c=Array(o),h,u,f,p,m;for(m=0,h=0;h<s;++h)for(f=e[h],p=e[h+1],u=f;u!==p;++u)l[m]=h,a[m]=i[u],c[m]=r[u],++m;return[a,l,c]};numeric.sdim=function n(t,e,i){if(typeof e>"u"&&(e=[]),typeof t!="object")return e;typeof i>"u"&&(i=0),i in e||(e[i]=0),t.length>e[i]&&(e[i]=t.length);var r;for(r in t)t.hasOwnProperty(r)&&n(t[r],e,i+1);return e};numeric.sclone=function n(t,e,i){typeof e>"u"&&(e=0),typeof i>"u"&&(i=numeric.sdim(t).length);var r,s=Array(t.length);if(e===i-1){for(r in t)t.hasOwnProperty(r)&&(s[r]=t[r]);return s}for(r in t)t.hasOwnProperty(r)&&(s[r]=n(t[r],e+1,i));return s};numeric.sdiag=function n(t){var e=t.length,i,r=Array(e),s,o,a;for(i=e-1;i>=1;i-=2)s=i-1,r[i]=[],r[i][i]=t[i],r[s]=[],r[s][s]=t[s];return i===0&&(r[0]=[],r[0][0]=t[i]),r};numeric.sidentity=function n(t){return numeric.sdiag(numeric.rep([t],1))};numeric.stranspose=function n(t){var e=[],i=t.length,r,s,o;for(r in t)if(t.hasOwnProperty(r)){o=t[r];for(s in o)o.hasOwnProperty(s)&&(typeof e[s]!="object"&&(e[s]=[]),e[s][r]=o[s])}return e};numeric.sLUP=function n(t,e){throw new Error("The function numeric.sLUP had a bug in it and has been removed. Please use the new numeric.ccsLUP function instead.")};numeric.sdotMM=function n(t,e){var i=t.length,r=e.length,s=numeric.stranspose(e),o=s.length,a,l,c,h,u,f,p=Array(i),m;for(c=i-1;c>=0;c--){for(m=[],a=t[c],u=o-1;u>=0;u--){f=0,l=s[u];for(h in a)a.hasOwnProperty(h)&&h in l&&(f+=a[h]*l[h]);f&&(m[u]=f)}p[c]=m}return p};numeric.sdotMV=function n(t,e){var i=t.length,r,s,o,a=Array(i),l;for(s=i-1;s>=0;s--){r=t[s],l=0;for(o in r)r.hasOwnProperty(o)&&e[o]&&(l+=r[o]*e[o]);l&&(a[s]=l)}return a};numeric.sdotVM=function n(t,e){var i,r,s,o,a=[],l;for(i in t)if(t.hasOwnProperty(i)){s=e[i],o=t[i];for(r in s)s.hasOwnProperty(r)&&(a[r]||(a[r]=0),a[r]+=o*s[r])}return a};numeric.sdotVV=function n(t,e){var i,r=0;for(i in t)t[i]&&e[i]&&(r+=t[i]*e[i]);return r};numeric.sdot=function n(t,e){var i=numeric.sdim(t).length,r=numeric.sdim(e).length,s=i*1e3+r;switch(s){case 0:return t*e;case 1001:return numeric.sdotVV(t,e);case 2001:return numeric.sdotMV(t,e);case 1002:return numeric.sdotVM(t,e);case 2002:return numeric.sdotMM(t,e);default:throw new Error("numeric.sdot not implemented for tensors of order "+i+" and "+r)}};numeric.sscatter=function n(t){var e=t[0].length,i,r,s,o=t.length,a=[],l;for(r=e-1;r>=0;--r)if(t[o-1][r]){for(l=a,s=0;s<o-2;s++)i=t[s][r],l[i]||(l[i]=[]),l=l[i];l[t[s][r]]=t[s+1][r]}return a};numeric.sgather=function n(t,e,i){typeof e>"u"&&(e=[]),typeof i>"u"&&(i=[]);var r,s,o;r=i.length;for(s in t)if(t.hasOwnProperty(s))if(i[r]=parseInt(s),o=t[s],typeof o=="number"){if(o){if(e.length===0)for(s=r+1;s>=0;--s)e[s]=[];for(s=r;s>=0;--s)e[s].push(i[s]);e[r+1].push(o)}}else n(o,e,i);return i.length>r&&i.pop(),e};numeric.cLU=function n(t){var e=t[0],i=t[1],r=t[2],x=e.length,s=0,o,a,l,c,h,u;for(o=0;o<x;o++)e[o]>s&&(s=e[o]);s++;var f=Array(s),p=Array(s),m=numeric.rep([s],1/0),b=numeric.rep([s],-1/0),P,S,v;for(l=0;l<x;l++)o=e[l],a=i[l],a<m[o]&&(m[o]=a),a>b[o]&&(b[o]=a);for(o=0;o<s-1;o++)b[o]>b[o+1]&&(b[o+1]=b[o]);for(o=s-1;o>=1;o--)m[o]<m[o-1]&&(m[o-1]=m[o]);var g=0,y=0;for(o=0;o<s;o++)p[o]=numeric.rep([b[o]-m[o]+1],0),f[o]=numeric.rep([o-m[o]],0),g+=o-m[o]+1,y+=b[o]-o+1;for(l=0;l<x;l++)o=e[l],p[o][i[l]-m[o]]=r[l];for(o=0;o<s-1;o++)for(c=o-m[o],P=p[o],a=o+1;m[a]<=o&&a<s;a++)if(h=o-m[a],u=b[o]-o,S=p[a],v=S[h]/P[c],v){for(l=1;l<=u;l++)S[l+h]-=v*P[l+c];f[a][o-m[a]]=v}var P=[],S=[],D=[],w=[],F=[],d=[],x,_,M;for(x=0,_=0,o=0;o<s;o++){for(c=m[o],h=b[o],M=p[o],a=o;a<=h;a++)M[a-c]&&(P[x]=o,S[x]=a,D[x]=M[a-c],x++);for(M=f[o],a=c;a<o;a++)M[a-c]&&(w[_]=o,F[_]=a,d[_]=M[a-c],_++);w[_]=o,F[_]=o,d[_]=1,_++}return{U:[P,S,D],L:[w,F,d]}};numeric.cLUsolve=function n(t,e){var i=t.L,r=t.U,s=numeric.clone(e),o=i[0],a=i[1],l=i[2],c=r[0],h=r[1],u=r[2],f=c.length,p=o.length,m=s.length,b,v,g;for(g=0,b=0;b<m;b++){for(;a[g]<b;)s[b]-=l[g]*s[a[g]],g++;g++}for(g=f-1,b=m-1;b>=0;b--){for(;h[g]>b;)s[b]-=u[g]*s[h[g]],g--;s[b]/=u[g],g--}return s};numeric.cgrid=function n(t,e){typeof t=="number"&&(t=[t,t]);var i=numeric.rep(t,-1),r,s,o;if(typeof e!="function")switch(e){case"L":e=function(a,l){return a>=t[0]/2||l<t[1]/2};break;default:e=function(a,l){return!0};break}for(o=0,r=1;r<t[0]-1;r++)for(s=1;s<t[1]-1;s++)e(r,s)&&(i[r][s]=o,o++);return i};numeric.cdelsq=function n(t){var e=[[-1,0],[0,-1],[0,1],[1,0]],i=numeric.dim(t),r=i[0],s=i[1],o,a,l,c,h,u=[],f=[],p=[];for(o=1;o<r-1;o++)for(a=1;a<s-1;a++)if(!(t[o][a]<0)){for(l=0;l<4;l++)c=o+e[l][0],h=a+e[l][1],!(t[c][h]<0)&&(u.push(t[o][a]),f.push(t[c][h]),p.push(-1));u.push(t[o][a]),f.push(t[o][a]),p.push(4)}return[u,f,p]};numeric.cdotMV=function n(t,e){var i,r=t[0],s=t[1],o=t[2],a,l=r.length,c;for(c=0,a=0;a<l;a++)r[a]>c&&(c=r[a]);for(c++,i=numeric.rep([c],0),a=0;a<l;a++)i[r[a]]+=o[a]*e[s[a]];return i};numeric.Spline=function n(t,e,i,r,s){this.x=t,this.yl=e,this.yr=i,this.kl=r,this.kr=s};numeric.Spline.prototype._at=function n(l,e){var i=this.x,r=this.yl,s=this.yr,o=this.kl,a=this.kr,l,c,h,u,f=numeric.add,p=numeric.sub,m=numeric.mul;c=p(m(o[e],i[e+1]-i[e]),p(s[e+1],r[e])),h=f(m(a[e+1],i[e]-i[e+1]),p(s[e+1],r[e])),u=(l-i[e])/(i[e+1]-i[e]);var b=u*(1-u);return f(f(f(m(1-u,r[e]),m(u,s[e+1])),m(c,b*(1-u))),m(h,b*u))};numeric.Spline.prototype.at=function n(t){if(typeof t=="number"){var e=this.x,h=e.length,i,r,s,o=Math.floor,a,l,c;for(i=0,r=h-1;r-i>1;)s=o((i+r)/2),e[s]<=t?i=s:r=s;return this._at(t,i)}var h=t.length,u,f=Array(h);for(u=h-1;u!==-1;--u)f[u]=this.at(t[u]);return f};numeric.Spline.prototype.diff=function n(){var t=this.x,e=this.yl,i=this.yr,r=this.kl,s=this.kr,o=e.length,a,l,c,h=r,u=s,f=Array(o),p=Array(o),m=numeric.add,b=numeric.mul,v=numeric.div,g=numeric.sub;for(a=o-1;a!==-1;--a)l=t[a+1]-t[a],c=g(i[a+1],e[a]),f[a]=v(m(b(c,6),b(r[a],-4*l),b(s[a+1],-2*l)),l*l),p[a+1]=v(m(b(c,-6),b(r[a],2*l),b(s[a+1],4*l)),l*l);return new numeric.Spline(t,h,u,f,p)};numeric.Spline.prototype.roots=function n(){function t(ht){return ht*ht}function e(ht,rt,q,K,ft){var lt=q*2-(rt-ht),mt=-K*2+(rt-ht),pt=(ft+1)*.5,Bt=pt*(1-pt);return(1-pt)*ht+pt*rt+lt*Bt*(1-pt)+mt*Bt*pt}var S=[],i=this.x,r=this.yl,s=this.yr,o=this.kl,a=this.kr;typeof r[0]=="number"&&(r=[r],s=[s],o=[o],a=[a]);var l=r.length,c=i.length-1,h,u,f,p,m,b,v,g,y,P,S=Array(l),D,w,F,d,x,_,M,E,R,L,I,N,O,U,z,X,$,tt=Math.sqrt;for(h=0;h!==l;++h){for(v=r[h],g=s[h],y=o[h],P=a[h],D=[],u=0;u!==c;u++){for(u>0&&g[u]*v[u]<0&&D.push(i[u]),R=i[u+1]-i[u],L=i[u],d=v[u],x=g[u+1],w=y[u]/R,F=P[u+1]/R,E=t(w-F+3*(d-x))+12*F*d,_=F+3*d+2*w-3*x,M=3*(F+w+2*(d-x)),E<=0?(N=_/M,N>i[u]&&N<i[u+1]?I=[i[u],N,i[u+1]]:I=[i[u],i[u+1]]):(N=(_-tt(E))/M,O=(_+tt(E))/M,I=[i[u]],N>i[u]&&N<i[u+1]&&I.push(N),O>i[u]&&O<i[u+1]&&I.push(O),I.push(i[u+1])),z=I[0],N=this._at(z,u),f=0;f<I.length-1;f++){if(X=I[f+1],O=this._at(X,u),N===0){D.push(z),z=X,N=O;continue}if(O===0||N*O>0){z=X,N=O;continue}for(var it=0;$=(N*X-O*z)/(N-O),!($<=z||$>=X);)if(U=this._at($,u),U*O>0)X=$,O=U,it===-1&&(N*=.5),it=-1;else if(U*N>0)z=$,N=U,it===1&&(O*=.5),it=1;else break;D.push($),z=I[f+1],N=this._at(z,u)}O===0&&D.push(X)}S[h]=D}return typeof this.yl[0]=="number"?S[0]:S};numeric.spline=function n(t,e,i,r){var s=t.length,o=[],a=[],l=[],c,h=numeric.sub,u=numeric.mul,f=numeric.add;for(c=s-2;c>=0;c--)a[c]=t[c+1]-t[c],l[c]=h(e[c+1],e[c]);(typeof i=="string"||typeof r=="string")&&(i=r="periodic");var p=[[],[],[]];switch(typeof i){case"undefined":o[0]=u(3/(a[0]*a[0]),l[0]),p[0].push(0,0),p[1].push(0,1),p[2].push(2/a[0],1/a[0]);break;case"string":o[0]=f(u(3/(a[s-2]*a[s-2]),l[s-2]),u(3/(a[0]*a[0]),l[0])),p[0].push(0,0,0),p[1].push(s-2,0,1),p[2].push(1/a[s-2],2/a[s-2]+2/a[0],1/a[0]);break;default:o[0]=i,p[0].push(0),p[1].push(0),p[2].push(1);break}for(c=1;c<s-1;c++)o[c]=f(u(3/(a[c-1]*a[c-1]),l[c-1]),u(3/(a[c]*a[c]),l[c])),p[0].push(c,c,c),p[1].push(c-1,c,c+1),p[2].push(1/a[c-1],2/a[c-1]+2/a[c],1/a[c]);switch(typeof r){case"undefined":o[s-1]=u(3/(a[s-2]*a[s-2]),l[s-2]),p[0].push(s-1,s-1),p[1].push(s-2,s-1),p[2].push(1/a[s-2],2/a[s-2]);break;case"string":p[1][p[1].length-1]=0;break;default:o[s-1]=r,p[0].push(s-1),p[1].push(s-1),p[2].push(1);break}typeof o[0]!="number"?o=numeric.transpose(o):o=[o];var m=Array(o.length);if(typeof i=="string")for(c=m.length-1;c!==-1;--c)m[c]=numeric.ccsLUPSolve(numeric.ccsLUP(numeric.ccsScatter(p)),o[c]),m[c][s-1]=m[c][0];else for(c=m.length-1;c!==-1;--c)m[c]=numeric.cLUsolve(numeric.cLU(p),o[c]);return typeof e[0]=="number"?m=m[0]:m=numeric.transpose(m),new numeric.Spline(t,e,e,m,m)};numeric.fftpow2=function n(t,e){var i=t.length;if(i!==1){var r=Math.cos,s=Math.sin,o,a,l=Array(i/2),c=Array(i/2),h=Array(i/2),u=Array(i/2);for(a=i/2,o=i-1;o!==-1;--o)--a,h[a]=t[o],u[a]=e[o],--o,l[a]=t[o],c[a]=e[o];n(l,c),n(h,u),a=i/2;var f,p=-6.283185307179586/i,m,b;for(o=i-1;o!==-1;--o)--a,a===-1&&(a=i/2-1),f=p*o,m=r(f),b=s(f),t[o]=l[a]+m*h[a]-b*u[a],e[o]=c[a]+m*u[a]+b*h[a]}};numeric._ifftpow2=function n(t,e){var i=t.length;if(i!==1){var r=Math.cos,s=Math.sin,o,a,l=Array(i/2),c=Array(i/2),h=Array(i/2),u=Array(i/2);for(a=i/2,o=i-1;o!==-1;--o)--a,h[a]=t[o],u[a]=e[o],--o,l[a]=t[o],c[a]=e[o];n(l,c),n(h,u),a=i/2;var f,p=6.283185307179586/i,m,b;for(o=i-1;o!==-1;--o)--a,a===-1&&(a=i/2-1),f=p*o,m=r(f),b=s(f),t[o]=l[a]+m*h[a]-b*u[a],e[o]=c[a]+m*u[a]+b*h[a]}};numeric.ifftpow2=function n(t,e){numeric._ifftpow2(t,e),numeric.diveq(t,t.length),numeric.diveq(e,e.length)};numeric.convpow2=function n(t,e,i,r){numeric.fftpow2(t,e),numeric.fftpow2(i,r);var s,o=t.length,a,l,c,h;for(s=o-1;s!==-1;--s)a=t[s],c=e[s],l=i[s],h=r[s],t[s]=a*l-c*h,e[s]=a*h+c*l;numeric.ifftpow2(t,e)};numeric.T.prototype.fft=function n(){var t=this.x,e=this.y,i=t.length,r=Math.log,s=r(2),o=Math.ceil(r(2*i-1)/s),a=Math.pow(2,o),l=numeric.rep([a],0),c=numeric.rep([a],0),h=Math.cos,u=Math.sin,f,p=-3.141592653589793/i,m,b=numeric.rep([a],0),v=numeric.rep([a],0),g=Math.floor(i/2);for(f=0;f<i;f++)b[f]=t[f];if(typeof e<"u")for(f=0;f<i;f++)v[f]=e[f];for(l[0]=1,f=1;f<=a/2;f++)m=p*f*f,l[f]=h(m),c[f]=u(m),l[a-f]=h(m),c[a-f]=u(m);var y=new numeric.T(b,v),P=new numeric.T(l,c);return y=y.mul(P),numeric.convpow2(y.x,y.y,numeric.clone(P.x),numeric.neg(P.y)),y=y.mul(P),y.x.length=i,y.y.length=i,y};numeric.T.prototype.ifft=function n(){var t=this.x,e=this.y,i=t.length,r=Math.log,s=r(2),o=Math.ceil(r(2*i-1)/s),a=Math.pow(2,o),l=numeric.rep([a],0),c=numeric.rep([a],0),h=Math.cos,u=Math.sin,f,p=3.141592653589793/i,m,b=numeric.rep([a],0),v=numeric.rep([a],0),g=Math.floor(i/2);for(f=0;f<i;f++)b[f]=t[f];if(typeof e<"u")for(f=0;f<i;f++)v[f]=e[f];for(l[0]=1,f=1;f<=a/2;f++)m=p*f*f,l[f]=h(m),c[f]=u(m),l[a-f]=h(m),c[a-f]=u(m);var y=new numeric.T(b,v),P=new numeric.T(l,c);return y=y.mul(P),numeric.convpow2(y.x,y.y,numeric.clone(P.x),numeric.neg(P.y)),y=y.mul(P),y.x.length=i,y.y.length=i,y.div(i)};numeric.gradient=function n(t,e){var i=e.length,r=t(e);if(isNaN(r))throw new Error("gradient: f(x) is a NaN!");var m=Math.max,s,o=numeric.clone(e),a,l,c=Array(i),h=numeric.div,u=numeric.sub,f,p,m=Math.max,b=.001,v=Math.abs,g=Math.min,y,P,S,D=0,w,F,d;for(s=0;s<i;s++)for(var x=m(1e-6*r,1e-8);;){if(++D,D>20)throw new Error("Numerical gradient fails");if(o[s]=e[s]+x,a=t(o),o[s]=e[s]-x,l=t(o),o[s]=e[s],isNaN(a)||isNaN(l)){x/=16;continue}if(c[s]=(a-l)/(2*x),y=e[s]-x,P=e[s],S=e[s]+x,w=(a-r)/x,F=(r-l)/x,d=m(v(c[s]),v(r),v(a),v(l),v(y),v(P),v(S),1e-8),f=g(m(v(w-c[s]),v(F-c[s]),v(w-F))/d,x/d),f>b)x/=16;else break}return c};numeric.uncmin=function n(t,e,i,r,s,o,a){var l=numeric.gradient;typeof a>"u"&&(a={}),typeof i>"u"&&(i=1e-8),typeof r>"u"&&(r=function(K){return l(t,K)}),typeof s>"u"&&(s=1e3),e=numeric.clone(e);var c=e.length,h=t(e),u,f;if(isNaN(h))throw new Error("uncmin: f(x0) is a NaN!");var p=Math.max,m=numeric.norm2;i=p(i,numeric.epsilon);var b,v,g,y=a.Hinv||numeric.identity(c),P=numeric.dot,S=numeric.inv,D=numeric.sub,w=numeric.add,F=numeric.tensor,d=numeric.div,x=numeric.mul,_=numeric.all,M=numeric.isFinite,E=numeric.neg,R=0,L,I,N,O,U,z,X,$,tt,it,ht,rt,q="";for(v=r(e);R<s;){if(typeof o=="function"&&o(R,e,h,v,y)){q="Callback returned true";break}if(!_(M(v))){q="Gradient has Infinity or NaN";break}if(b=E(P(y,v)),!_(M(b))){q="Search direction has Infinity or NaN";break}if(it=m(b),it<i){q="Newton step smaller than tol";break}for(tt=1,f=P(v,b),N=e;R<s&&!(tt*it<i);){if(I=x(b,tt),N=w(e,I),u=t(N),u-h>=.1*tt*f||isNaN(u)){tt*=.5,++R;continue}break}if(tt*it<i){q="Line search step size smaller than tol";break}if(R===s){q="maxit reached during line search";break}g=r(N),O=D(g,v),X=P(O,I),U=P(y,O),y=D(w(y,x((X+P(O,U))/(X*X),F(I,I))),d(w(F(U,I),F(I,U)),X)),e=N,h=u,v=g,++R}return{solution:e,f:h,gradient:v,invHessian:y,iterations:R,message:q}};numeric.Dopri=function n(t,e,i,r,s,o,a){this.x=t,this.y=e,this.f=i,this.ymid=r,this.iterations=s,this.events=a,this.message=o};numeric.Dopri.prototype._at=function n(v,e){function i(_){return _*_}var r=this,s=r.x,o=r.y,a=r.f,l=r.ymid,c=s.length,h,u,f,p,m,b,v,g=Math.floor,y,P=.5,S=numeric.add,D=numeric.mul,w=numeric.sub,F,d,x;return h=s[e],u=s[e+1],p=o[e],m=o[e+1],y=u-h,f=h+P*y,b=l[e],F=w(a[e],D(p,1/(h-f)+2/(h-u))),d=w(a[e+1],D(m,1/(u-f)+2/(u-h))),x=[i(v-u)*(v-f)/i(h-u)/(h-f),i(v-h)*i(v-u)/i(h-f)/i(u-f),i(v-h)*(v-f)/i(u-h)/(u-f),(v-h)*i(v-u)*(v-f)/i(h-u)/(h-f),(v-u)*i(v-h)*(v-f)/i(h-u)/(u-f)],S(S(S(S(D(p,x[0]),D(b,x[1])),D(m,x[2])),D(F,x[3])),D(d,x[4]))};numeric.Dopri.prototype.at=function n(t){var e,i,r,s=Math.floor;if(typeof t!="number"){var o=t.length,a=Array(o);for(e=o-1;e!==-1;--e)a[e]=this.at(t[e]);return a}var l=this.x;for(e=0,i=l.length-1;i-e>1;)r=s(.5*(e+i)),l[r]<=t?e=r:i=r;return this._at(t,e)};numeric.dopri=function n(t,e,i,r,s,o,a){typeof s>"u"&&(s=1e-6),typeof o>"u"&&(o=1e3);var l=[t],c=[i],h=[r(t,i)],u,f,p,m,b,v,g=[],y=1/5,P=[3/40,9/40],S=[44/45,-56/15,32/9],D=[19372/6561,-25360/2187,64448/6561,-212/729],w=[9017/3168,-355/33,46732/5247,49/176,-5103/18656],F=[35/384,0,500/1113,125/192,-2187/6784,11/84],d=[.5*6025192743/30085553152,0,.5*51252292925/65400821598,.5*-2691868925/45128329728,.5*187940372067/1594534317056,.5*-1776094331/19743644256,.5*11237099/235043384],x=[1/5,3/10,4/5,8/9,1,1],_=[-71/57600,0,71/16695,-71/1920,17253/339200,-22/525,1/40],M=0,E,R,L=(e-t)/10,I=0,N=numeric.add,O=numeric.mul,U,z,X=Math.max,$=Math.min,tt=Math.abs,it=numeric.norminf,ht=Math.pow,rt=numeric.any,q=numeric.lt,K=numeric.and,ft=numeric.sub,lt,mt,pt,Bt=new numeric.Dopri(l,c,h,g,-1,"");for(typeof a=="function"&&(lt=a(t,i));t<e&&I<o;){if(++I,t+L>e&&(L=e-t),u=r(t+x[0]*L,N(i,O(y*L,h[M]))),f=r(t+x[1]*L,N(N(i,O(P[0]*L,h[M])),O(P[1]*L,u))),p=r(t+x[2]*L,N(N(N(i,O(S[0]*L,h[M])),O(S[1]*L,u)),O(S[2]*L,f))),m=r(t+x[3]*L,N(N(N(N(i,O(D[0]*L,h[M])),O(D[1]*L,u)),O(D[2]*L,f)),O(D[3]*L,p))),b=r(t+x[4]*L,N(N(N(N(N(i,O(w[0]*L,h[M])),O(w[1]*L,u)),O(w[2]*L,f)),O(w[3]*L,p)),O(w[4]*L,m))),U=N(N(N(N(N(i,O(h[M],L*F[0])),O(f,L*F[2])),O(p,L*F[3])),O(m,L*F[4])),O(b,L*F[5])),v=r(t+L,U),E=N(N(N(N(N(O(h[M],L*_[0]),O(f,L*_[2])),O(p,L*_[3])),O(m,L*_[4])),O(b,L*_[5])),O(v,L*_[6])),typeof E=="number"?z=tt(E):z=it(E),z>s){if(L=.2*L*ht(s/z,.25),t+L===t){Bt.msg="Step size became too small";break}continue}if(g[M]=N(N(N(N(N(N(i,O(h[M],L*d[0])),O(f,L*d[2])),O(p,L*d[3])),O(m,L*d[4])),O(b,L*d[5])),O(v,L*d[6])),++M,l[M]=t+L,c[M]=U,h[M]=v,typeof a=="function"){var wt,vt=t,G=t+.5*L,Ut;if(mt=a(G,g[M-1]),pt=K(q(lt,0),q(0,mt)),rt(pt)||(vt=G,G=t+L,lt=mt,mt=a(G,U),pt=K(q(lt,0),q(0,mt))),rt(pt)){for(var te,ue,At,de,Dt=0,kt=1,W=1;;){if(typeof lt=="number")Ut=(W*mt*vt-kt*lt*G)/(W*mt-kt*lt);else for(Ut=G,R=lt.length-1;R!==-1;--R)lt[R]<0&&mt[R]>0&&(Ut=$(Ut,(W*mt[R]*vt-kt*lt[R]*G)/(W*mt[R]-kt*lt[R])));if(Ut<=vt||Ut>=G)break;wt=Bt._at(Ut,M-1),de=a(Ut,wt),At=K(q(lt,0),q(0,de)),rt(At)?(G=Ut,mt=de,pt=At,W=1,Dt===-1?kt*=.5:kt=1,Dt=-1):(vt=Ut,lt=de,kt=1,Dt===1?W*=.5:W=1,Dt=1)}return U=Bt._at(.5*(t+Ut),M-1),Bt.f[M]=r(Ut,wt),Bt.x[M]=Ut,Bt.y[M]=wt,Bt.ymid[M-1]=U,Bt.events=pt,Bt.iterations=I,Bt}}t+=L,i=U,lt=mt,L=$(.8*L*ht(s/z,.25),4*L)}return Bt.iterations=I,Bt};numeric.LU=function(n,t){t=t||!1;var e=Math.abs,i,r,s,o,a,l,c,h,u,f=n.length,p=f-1,m=new Array(f);for(t||(n=numeric.clone(n)),s=0;s<f;++s){for(c=s,l=n[s],u=e(l[s]),r=s+1;r<f;++r)o=e(n[r][s]),u<o&&(u=o,c=r);for(m[s]=c,c!=s&&(n[s]=n[c],n[c]=l,l=n[s]),a=l[s],i=s+1;i<f;++i)n[i][s]/=a;for(i=s+1;i<f;++i){for(h=n[i],r=s+1;r<p;++r)h[r]-=h[s]*l[r],++r,h[r]-=h[s]*l[r];r===p&&(h[r]-=h[s]*l[r])}}return{LU:n,P:m}};numeric.LUsolve=function n(t,e){var i,r,s=t.LU,o=s.length,a=numeric.clone(e),l=t.P,c,h,u,f;for(i=o-1;i!==-1;--i)a[i]=e[i];for(i=0;i<o;++i)for(c=l[i],l[i]!==i&&(f=a[i],a[i]=a[c],a[c]=f),h=s[i],r=0;r<i;++r)a[i]-=a[r]*h[r];for(i=o-1;i>=0;--i){for(h=s[i],r=i+1;r<o;++r)a[i]-=a[r]*h[r];a[i]/=h[i]}return a};numeric.solve=function n(t,e,i){return numeric.LUsolve(numeric.LU(t,i),e)};numeric.echelonize=function n(t){var e=numeric.dim(t),i=e[0],r=e[1],s=numeric.identity(i),o=Array(i),a,l,c,h,u,f,p,m,b=Math.abs,v=numeric.diveq;for(t=numeric.clone(t),a=0;a<i;++a){for(c=0,u=t[a],f=s[a],l=1;l<r;++l)b(u[c])<b(u[l])&&(c=l);for(o[a]=c,v(f,u[c]),v(u,u[c]),l=0;l<i;++l)if(l!==a){for(p=t[l],m=p[c],h=r-1;h!==-1;--h)p[h]-=u[h]*m;for(p=s[l],h=i-1;h!==-1;--h)p[h]-=f[h]*m}}return{I:s,A:t,P:o}};numeric.__solveLP=function n(t,e,i,r,s,o,a){var l=numeric.sum,c=numeric.log,h=numeric.mul,u=numeric.sub,f=numeric.dot,p=numeric.div,m=numeric.add,b=t.length,v=i.length,g,y=!1,P,S=0,D=1,w,F,d=numeric.transpose(e),x=numeric.svd,_=numeric.transpose,M=numeric.leq,E=Math.sqrt,R=Math.abs,L=numeric.muleq,I=numeric.norminf,N=numeric.any,O=Math.min,U=numeric.all,z=numeric.gt,X=Array(b),$=Array(v),tt=numeric.rep([v],1),it,ht=numeric.solve,rt=u(i,f(e,o)),q,K=f(t,t),ft;for(q=S;q<s;++q){var lt,mt,pt;for(lt=v-1;lt!==-1;--lt)$[lt]=p(e[lt],rt[lt]);var Bt=_($);for(lt=b-1;lt!==-1;--lt)X[lt]=l(Bt[lt]);D=.25*R(K/f(t,X));var wt=100*E(K/f(X,X));for((!isFinite(D)||D>wt)&&(D=wt),ft=m(t,h(D,X)),it=f(Bt,$),lt=b-1;lt!==-1;--lt)it[lt][lt]+=1;pt=ht(it,p(ft,D),!0);var vt=p(rt,f(e,pt)),G=1;for(lt=v-1;lt!==-1;--lt)vt[lt]<0&&(G=O(G,-.999*vt[lt]));if(g=u(o,h(pt,G)),rt=u(i,f(e,g)),!U(z(rt,0)))return{solution:o,message:"",iterations:q};if(o=g,D<r)return{solution:g,message:"",iterations:q};if(a){var Ut=f(t,ft),te=f(e,ft);for(y=!0,lt=v-1;lt!==-1;--lt)if(Ut*te[lt]<0){y=!1;break}}else o[b-1]>=0?y=!1:y=!0;if(y)return{solution:g,message:"Unbounded",iterations:q}}return{solution:o,message:"maximum iteration count exceeded",iterations:q}};numeric._solveLP=function n(t,e,i,r,s){var o=t.length,a=i.length,P,l=numeric.sum,c=numeric.log,h=numeric.mul,u=numeric.sub,f=numeric.dot,p=numeric.div,m=numeric.add,b=numeric.rep([o],0).concat([1]),v=numeric.rep([a,1],-1),g=numeric.blockMatrix([[e,v]]),y=i,P=numeric.rep([o],0).concat(Math.max(0,numeric.sup(numeric.neg(i)))+1),S=numeric.__solveLP(b,g,y,r,s,P,!1),D=numeric.clone(S.solution);D.length=o;var w=numeric.inf(u(i,f(e,D)));if(w<0)return{solution:NaN,message:"Infeasible",iterations:S.iterations};var F=numeric.__solveLP(t,e,i,r,s-S.iterations,D,!0);return F.iterations+=S.iterations,F};numeric.solveLP=function n(t,e,i,r,s,o,a){if(typeof a>"u"&&(a=1e3),typeof o>"u"&&(o=numeric.epsilon),typeof r>"u")return numeric._solveLP(t,e,i,o,a);var l=r.length,c=r[0].length,h=e.length,u=numeric.echelonize(r),f=numeric.rep([c],0),p=u.P,m=[],b;for(b=p.length-1;b!==-1;--b)f[p[b]]=1;for(b=c-1;b!==-1;--b)f[b]===0&&m.push(b);var v=numeric.getRange,g=numeric.linspace(0,l-1),y=numeric.linspace(0,h-1),P=v(r,g,m),S=v(e,y,p),D=v(e,y,m),w=numeric.dot,F=numeric.sub,d=w(S,u.I),x=F(D,w(d,P)),_=F(i,w(d,s)),M=Array(p.length),E=Array(m.length);for(b=p.length-1;b!==-1;--b)M[b]=t[p[b]];for(b=m.length-1;b!==-1;--b)E[b]=t[m[b]];var R=F(E,w(M,w(u.I,P))),L=numeric._solveLP(R,x,_,o,a),I=L.solution;if(I!==I)return L;var N=w(u.I,F(s,w(P,I))),O=Array(t.length);for(b=p.length-1;b!==-1;--b)O[p[b]]=N[b];for(b=m.length-1;b!==-1;--b)O[m[b]]=I[b];return{solution:O,message:L.message,iterations:L.iterations}};numeric.MPStoLP=function n(t){t instanceof String&&t.split(`
`);var e=0,i=["Initial state","NAME","ROWS","COLUMNS","RHS","BOUNDS","ENDATA"],r=t.length,s,o,a,l=0,c={},h=[],u=0,f={},p=0,m,b=[],v=[],g=[];function y(F){throw new Error("MPStoLP: "+F+`
Line `+s+": "+t[s]+`
Current state: `+i[e]+`
`)}for(s=0;s<r;++s){a=t[s];var P=a.match(/\S*/g),S=[];for(o=0;o<P.length;++o)P[o]!==""&&S.push(P[o]);if(S.length!==0){for(o=0;o<i.length&&a.substr(0,i[o].length)!==i[o];++o);if(o<i.length){if(e=o,o===1&&(m=S[1]),o===6)return{name:m,c:b,A:numeric.transpose(v),b:g,rows:c,vars:f};continue}switch(e){case 0:case 1:y("Unexpected line");case 2:switch(S[0]){case"N":l===0?l=S[1]:y("Two or more N rows");break;case"L":c[S[1]]=u,h[u]=1,g[u]=0,++u;break;case"G":c[S[1]]=u,h[u]=-1,g[u]=0,++u;break;case"E":c[S[1]]=u,h[u]=0,g[u]=0,++u;break;default:y("Parse error "+numeric.prettyPrint(S))}break;case 3:f.hasOwnProperty(S[0])||(f[S[0]]=p,b[p]=0,v[p]=numeric.rep([u],0),++p);var D=f[S[0]];for(o=1;o<S.length;o+=2){if(S[o]===l){b[D]=parseFloat(S[o+1]);continue}var w=c[S[o]];v[D][w]=(h[w]<0?-1:1)*parseFloat(S[o+1])}break;case 4:for(o=1;o<S.length;o+=2)g[c[S[o]]]=(h[c[S[o]]]<0?-1:1)*parseFloat(S[o+1]);break;case 5:break;case 6:y("Internal error")}}}y("Reached end of file without ENDATA")};numeric.seedrandom={pow:Math.pow,random:Math.random};(function(n,t,e,i,r,s,o){t.seedrandom=function(f,p){var m=[],b;return f=c(l(p?[f,n]:arguments.length?f:[new Date().getTime(),n,window],3),m),b=new a(m),c(b.S,n),t.random=function(){for(var g=b.g(i),y=o,P=0;g<r;)g=(g+P)*e,y*=e,P=b.g(1);for(;g>=s;)g/=2,y/=2,P>>>=1;return(g+P)/y},f};function a(u){var f,p,m=this,b=u.length,v=0,g=m.i=m.j=m.m=0;for(m.S=[],m.c=[],b||(u=[b++]);v<e;)m.S[v]=v++;for(v=0;v<e;v++)f=m.S[v],g=h(g+f+u[v%b]),p=m.S[g],m.S[v]=p,m.S[g]=f;m.g=function(P){var S=m.S,D=h(m.i+1),w=S[D],F=h(m.j+w),d=S[F];S[D]=d,S[F]=w;for(var x=S[h(w+d)];--P;)D=h(D+1),w=S[D],F=h(F+w),d=S[F],S[D]=d,S[F]=w,x=x*e+S[h(w+d)];return m.i=D,m.j=F,x},m.g(e)}function l(u,f,p,m,b){if(p=[],b=typeof u,f&&b=="object"){for(m in u)if(m.indexOf("S")<5)try{p.push(l(u[m],f-1))}catch{}}return p.length?p:u+(b!="string"?"\0":"")}function c(u,f,p,m){for(u+="",p=0,m=0;m<u.length;m++)f[h(m)]=h((p^=f[h(m)]*19)+u.charCodeAt(m));u="";for(m in f)u+=String.fromCharCode(f[m]);return u}function h(u){return u&e-1}o=t.pow(e,i),r=t.pow(2,r),s=r*2,c(t.random(),n)})([],numeric.seedrandom,256,6,52);(function(n){function t(l){if(typeof l!="object")return l;var c=[],h,u=l.length;for(h=0;h<u;h++)c[h+1]=t(l[h]);return c}function e(l){if(typeof l!="object")return l;var c=[],h,u=l.length;for(h=1;h<u;h++)c[h-1]=e(l[h]);return c}function i(l,c,h){var u,f,p,m,b;for(p=1;p<=h;p=p+1){for(l[p][p]=1/l[p][p],b=-l[p][p],u=1;u<p;u=u+1)l[u][p]=b*l[u][p];if(m=p+1,h<m)break;for(f=m;f<=h;f=f+1)for(b=l[p][f],l[p][f]=0,u=1;u<=p;u=u+1)l[u][f]=l[u][f]+b*l[u][p]}}function r(l,c,h,u){var f,p,m,b;for(p=1;p<=h;p=p+1){for(b=0,f=1;f<p;f=f+1)b=b+l[f][p]*u[f];u[p]=(u[p]-b)/l[p][p]}for(m=1;m<=h;m=m+1)for(p=h+1-m,u[p]=u[p]/l[p][p],b=-u[p],f=1;f<p;f=f+1)u[f]=u[f]+b*l[f][p]}function s(l,c,h,u){var f,p,m,b,v,g;for(p=1;p<=h;p=p+1){if(u[1]=p,g=0,m=p-1,m<1){if(g=l[p][p]-g,g<=0)break;l[p][p]=Math.sqrt(g)}else{for(b=1;b<=m;b=b+1){for(v=l[b][p],f=1;f<b;f=f+1)v=v-l[f][p]*l[f][b];v=v/l[b][b],l[b][p]=v,g=g+v*v}if(g=l[p][p]-g,g<=0)break;l[p][p]=Math.sqrt(g)}u[1]=0}}function o(l,c,h,u,f,p,m,b,v,g,y,P,S,D,w,F){var d,x,_,M,E,R,L,I,N,O,U,z,X,$,tt,it,ht,rt,q,K,ft,lt,mt,pt,Bt,wt,vt;X=Math.min(u,g),_=2*u+X*(X+5)/2+2*g+1,pt=1e-60;do pt=pt+pt,Bt=1+.1*pt,wt=1+.2*pt;while(Bt<=1||wt<=1);for(d=1;d<=u;d=d+1)w[d]=c[d];for(d=u+1;d<=_;d=d+1)w[d]=0;for(d=1;d<=g;d=d+1)P[d]=0;if(E=[],F[1]===0){if(s(l,h,u,E),E[1]!==0){F[1]=2;return}r(l,h,u,c),i(l,h,u)}else{for(x=1;x<=u;x=x+1)for(f[x]=0,d=1;d<=x;d=d+1)f[x]=f[x]+l[d][x]*c[d];for(x=1;x<=u;x=x+1)for(c[x]=0,d=x;d<=u;d=d+1)c[x]=c[x]+l[x][d]*f[d]}for(p[1]=0,x=1;x<=u;x=x+1)for(f[x]=c[x],p[1]=p[1]+w[x]*f[x],w[x]=0,d=x+1;d<=u;d=d+1)l[d][x]=0;for(p[1]=-p[1]/2,F[1]=0,L=u,I=L+u,U=I+X,N=U+X+1,O=N+X*(X+1)/2,$=O+g,d=1;d<=g;d=d+1){for(it=0,x=1;x<=u;x=x+1)it=it+m[x][d]*m[x][d];w[$+d]=Math.sqrt(it)}S=0,D[1]=0,D[2]=0;function G(){for(D[1]=D[1]+1,_=O,d=1;d<=g;d=d+1){for(_=_+1,it=-b[d],x=1;x<=u;x=x+1)it=it+m[x][d]*f[x];if(Math.abs(it)<pt&&(it=0),d>y)w[_]=it;else if(w[_]=-Math.abs(it),it>0){for(x=1;x<=u;x=x+1)m[x][d]=-m[x][d];b[d]=-b[d]}}for(d=1;d<=S;d=d+1)w[O+P[d]]=0;for(z=0,tt=0,d=1;d<=g;d=d+1)w[O+d]<tt*w[$+d]&&(z=d,tt=w[O+d]/w[$+d]);return z===0?999:0}function Ut(){for(d=1;d<=u;d=d+1){for(it=0,x=1;x<=u;x=x+1)it=it+l[x][d]*m[x][z];w[d]=it}for(M=L,d=1;d<=u;d=d+1)w[M+d]=0;for(x=S+1;x<=u;x=x+1)for(d=1;d<=u;d=d+1)w[M+d]=w[M+d]+l[d][x]*w[x];for(lt=!0,d=S;d>=1;d=d-1){for(it=w[d],_=N+d*(d+3)/2,M=_-d,x=d+1;x<=S;x=x+1)it=it-w[_]*w[I+x],_=_+x;if(it=it/w[M],w[I+d]=it,P[d]<y||it<0)break;lt=!1,R=d}if(!lt)for(ht=w[U+R]/w[I+R],d=1;d<=S&&!(P[d]<y||w[I+d]<0);d=d+1)tt=w[U+d]/w[I+d],tt<ht&&(ht=tt,R=d);for(it=0,d=L+1;d<=L+u;d=d+1)it=it+w[d]*w[d];if(Math.abs(it)<=pt){if(lt)return F[1]=1,999;for(d=1;d<=S;d=d+1)w[U+d]=w[U+d]-ht*w[I+d];return w[U+S+1]=w[U+S+1]+ht,700}else{for(it=0,d=1;d<=u;d=d+1)it=it+w[L+d]*m[d][z];for(rt=-w[O+z]/it,mt=!0,lt||ht<rt&&(rt=ht,mt=!1),d=1;d<=u;d=d+1)f[d]=f[d]+rt*w[L+d],Math.abs(f[d])<pt&&(f[d]=0);for(p[1]=p[1]+rt*it*(rt/2+w[U+S+1]),d=1;d<=S;d=d+1)w[U+d]=w[U+d]-rt*w[I+d];if(w[U+S+1]=w[U+S+1]+rt,mt){for(S=S+1,P[S]=z,_=N+(S-1)*S/2+1,d=1;d<=S-1;d=d+1)w[_]=w[d],_=_+1;if(S===u)w[_]=w[u];else{for(d=u;d>=S+1&&!(w[d]===0||(q=Math.max(Math.abs(w[d-1]),Math.abs(w[d])),K=Math.min(Math.abs(w[d-1]),Math.abs(w[d])),w[d-1]>=0?tt=Math.abs(q*Math.sqrt(1+K*K/(q*q))):tt=-Math.abs(q*Math.sqrt(1+K*K/(q*q))),q=w[d-1]/tt,K=w[d]/tt,q===1));d=d-1)if(q===0)for(w[d-1]=K*tt,x=1;x<=u;x=x+1)tt=l[x][d-1],l[x][d-1]=l[x][d],l[x][d]=tt;else for(w[d-1]=tt,ft=K/(1+q),x=1;x<=u;x=x+1)tt=q*l[x][d-1]+K*l[x][d],l[x][d]=ft*(l[x][d-1]+tt)-l[x][d],l[x][d-1]=tt;w[_]=w[S]}}else{for(it=-b[z],x=1;x<=u;x=x+1)it=it+f[x]*m[x][z];if(z>y)w[O+z]=it;else if(w[O+z]=-Math.abs(it),it>0){for(x=1;x<=u;x=x+1)m[x][z]=-m[x][z];b[z]=-b[z]}return 700}}return 0}function te(){if(_=N+R*(R+1)/2+1,M=_+R,w[M]===0||(q=Math.max(Math.abs(w[M-1]),Math.abs(w[M])),K=Math.min(Math.abs(w[M-1]),Math.abs(w[M])),w[M-1]>=0?tt=Math.abs(q*Math.sqrt(1+K*K/(q*q))):tt=-Math.abs(q*Math.sqrt(1+K*K/(q*q))),q=w[M-1]/tt,K=w[M]/tt,q===1))return 798;if(q===0){for(d=R+1;d<=S;d=d+1)tt=w[M-1],w[M-1]=w[M],w[M]=tt,M=M+d;for(d=1;d<=u;d=d+1)tt=l[d][R],l[d][R]=l[d][R+1],l[d][R+1]=tt}else{for(ft=K/(1+q),d=R+1;d<=S;d=d+1)tt=q*w[M-1]+K*w[M],w[M]=ft*(w[M-1]+tt)-w[M],w[M-1]=tt,M=M+d;for(d=1;d<=u;d=d+1)tt=q*l[d][R]+K*l[d][R+1],l[d][R+1]=ft*(l[d][R]+tt)-l[d][R+1],l[d][R]=tt}return 0}function ue(){for(M=_-R,d=1;d<=R;d=d+1)w[M]=w[_],_=_+1,M=M+1;return w[U+R]=w[U+R+1],P[R]=P[R+1],R=R+1,R<S?797:0}function At(){return w[U+S]=w[U+S+1],w[U+S+1]=0,P[S]=0,S=S-1,D[2]=D[2]+1,0}for(vt=0;;){if(vt=G(),vt===999)return;for(;vt=Ut(),vt!==0;){if(vt===999)return;if(vt===700)if(R===S)At();else{for(;te(),vt=ue(),vt===797;);At()}}}}function a(l,c,h,u,f,p){l=t(l),c=t(c),h=t(h);var m,b,v,g,y,P=[],S=[],D=[],w=[],F=[],d;if(f=f||0,p=p?t(p):[void 0,0],u=u?t(u):[],b=l.length-1,v=h[1].length-1,!u)for(m=1;m<=v;m=m+1)u[m]=0;for(m=1;m<=v;m=m+1)S[m]=0;for(g=0,y=Math.min(b,v),m=1;m<=b;m=m+1)D[m]=0;for(P[1]=0,m=1;m<=2*b+y*(y+5)/2+2*v+1;m=m+1)w[m]=0;for(m=1;m<=2;m=m+1)F[m]=0;return o(l,c,b,b,D,P,h,u,b,v,f,S,g,F,w,p),d="",p[1]===1&&(d="constraints are inconsistent, no solution!"),p[1]===2&&(d="matrix D in quadratic function is not positive definite!"),{solution:e(D),value:e(P),unconstrained_solution:e(c),iterations:e(F),iact:e(S),message:d}}n.solveQP=a})(numeric);numeric.svd=function n(t){var e,i=numeric.epsilon,r=1e-64/i,s=50,o=0,a=0,l=0,c=0,h=0,u=numeric.clone(t),f=u.length,p=u[0].length;if(f<p)throw"Need more rows than columns";var m=new Array(p),b=new Array(p);for(a=0;a<p;a++)m[a]=b[a]=0;var v=numeric.rep([p,p],0);function g(E,R){return E=Math.abs(E),R=Math.abs(R),E>R?E*Math.sqrt(1+R*R/E/E):R==0?E:R*Math.sqrt(1+E*E/R/R)}var y=0,P=0,S=0,D=0,w=0,F=0,d=0;for(a=0;a<p;a++){for(m[a]=P,d=0,h=a+1,l=a;l<f;l++)d+=u[l][a]*u[l][a];if(d<=r)P=0;else for(y=u[a][a],P=Math.sqrt(d),y>=0&&(P=-P),S=y*P-d,u[a][a]=y-P,l=h;l<p;l++){for(d=0,c=a;c<f;c++)d+=u[c][a]*u[c][l];for(y=d/S,c=a;c<f;c++)u[c][l]+=y*u[c][a]}for(b[a]=P,d=0,l=h;l<p;l++)d=d+u[a][l]*u[a][l];if(d<=r)P=0;else{for(y=u[a][a+1],P=Math.sqrt(d),y>=0&&(P=-P),S=y*P-d,u[a][a+1]=y-P,l=h;l<p;l++)m[l]=u[a][l]/S;for(l=h;l<f;l++){for(d=0,c=h;c<p;c++)d+=u[l][c]*u[a][c];for(c=h;c<p;c++)u[l][c]+=d*m[c]}}w=Math.abs(b[a])+Math.abs(m[a]),w>D&&(D=w)}for(a=p-1;a!=-1;a+=-1){if(P!=0){for(S=P*u[a][a+1],l=h;l<p;l++)v[l][a]=u[a][l]/S;for(l=h;l<p;l++){for(d=0,c=h;c<p;c++)d+=u[a][c]*v[c][l];for(c=h;c<p;c++)v[c][l]+=d*v[c][a]}}for(l=h;l<p;l++)v[a][l]=0,v[l][a]=0;v[a][a]=1,P=m[a],h=a}for(a=p-1;a!=-1;a+=-1){for(h=a+1,P=b[a],l=h;l<p;l++)u[a][l]=0;if(P!=0){for(S=u[a][a]*P,l=h;l<p;l++){for(d=0,c=h;c<f;c++)d+=u[c][a]*u[c][l];for(y=d/S,c=a;c<f;c++)u[c][l]+=y*u[c][a]}for(l=a;l<f;l++)u[l][a]=u[l][a]/P}else for(l=a;l<f;l++)u[l][a]=0;u[a][a]+=1}for(i=i*D,c=p-1;c!=-1;c+=-1)for(var x=0;x<s;x++){var _=!1;for(h=c;h!=-1;h+=-1){if(Math.abs(m[h])<=i){_=!0;break}if(Math.abs(b[h-1])<=i)break}if(!_){o=0,d=1;var M=h-1;for(a=h;a<c+1&&(y=d*m[a],m[a]=o*m[a],!(Math.abs(y)<=i));a++)for(P=b[a],S=g(y,P),b[a]=S,o=P/S,d=-y/S,l=0;l<f;l++)w=u[l][M],F=u[l][a],u[l][M]=w*o+F*d,u[l][a]=-w*d+F*o}if(F=b[c],h==c){if(F<0)for(b[c]=-F,l=0;l<p;l++)v[l][c]=-v[l][c];break}if(x>=s-1)throw"Error: no convergence.";for(D=b[h],w=b[c-1],P=m[c-1],S=m[c],y=((w-F)*(w+F)+(P-S)*(P+S))/(2*S*w),P=g(y,1),y<0?y=((D-F)*(D+F)+S*(w/(y-P)-S))/D:y=((D-F)*(D+F)+S*(w/(y+P)-S))/D,o=1,d=1,a=h+1;a<c+1;a++){for(P=m[a],w=b[a],S=d*P,P=o*P,F=g(y,S),m[a-1]=F,o=y/F,d=S/F,y=D*o+P*d,P=-D*d+P*o,S=w*d,w=w*o,l=0;l<p;l++)D=v[l][a-1],F=v[l][a],v[l][a-1]=D*o+F*d,v[l][a]=-D*d+F*o;for(F=g(y,S),b[a-1]=F,o=y/F,d=S/F,y=o*P+d*w,D=-d*P+o*w,l=0;l<f;l++)w=u[l][a-1],F=u[l][a],u[l][a-1]=w*o+F*d,u[l][a]=-w*d+F*o}m[h]=0,m[c]=y,b[c]=D}for(a=0;a<b.length;a++)b[a]<i&&(b[a]=0);for(a=0;a<p;a++)for(l=a-1;l>=0;l--)if(b[l]<b[a]){for(o=b[l],b[l]=b[a],b[a]=o,c=0;c<u.length;c++)e=u[c][a],u[c][a]=u[c][l],u[c][l]=e;for(c=0;c<v.length;c++)e=v[c][a],v[c][a]=v[c][l],v[c][l]=e;a=l}return{U:u,S:b,V:v}}});var fv=Mf((af,hv)=>{(function(n,t){typeof af=="object"&&typeof hv<"u"?t(af):typeof define=="function"&&define.amd?define(["exports"],t):(n=n||self,t(n.d3=n.d3||{}))})(af,function(n){"use strict";var t={value:function(){}};function e(){for(var a=0,l=arguments.length,c={},h;a<l;++a){if(!(h=arguments[a]+"")||h in c||/[\s.]/.test(h))throw new Error("illegal type: "+h);c[h]=[]}return new i(c)}function i(a){this._=a}function r(a,l){return a.trim().split(/^|\s+/).map(function(c){var h="",u=c.indexOf(".");if(u>=0&&(h=c.slice(u+1),c=c.slice(0,u)),c&&!l.hasOwnProperty(c))throw new Error("unknown type: "+c);return{type:c,name:h}})}i.prototype=e.prototype={constructor:i,on:function(a,l){var c=this._,h=r(a+"",c),u,f=-1,p=h.length;if(arguments.length<2){for(;++f<p;)if((u=(a=h[f]).type)&&(u=s(c[u],a.name)))return u;return}if(l!=null&&typeof l!="function")throw new Error("invalid callback: "+l);for(;++f<p;)if(u=(a=h[f]).type)c[u]=o(c[u],a.name,l);else if(l==null)for(u in c)c[u]=o(c[u],a.name,null);return this},copy:function(){var a={},l=this._;for(var c in l)a[c]=l[c].slice();return new i(a)},call:function(a,l){if((u=arguments.length-2)>0)for(var c=new Array(u),h=0,u,f;h<u;++h)c[h]=arguments[h+2];if(!this._.hasOwnProperty(a))throw new Error("unknown type: "+a);for(f=this._[a],h=0,u=f.length;h<u;++h)f[h].value.apply(l,c)},apply:function(a,l,c){if(!this._.hasOwnProperty(a))throw new Error("unknown type: "+a);for(var h=this._[a],u=0,f=h.length;u<f;++u)h[u].value.apply(l,c)}};function s(a,l){for(var c=0,h=a.length,u;c<h;++c)if((u=a[c]).name===l)return u.value}function o(a,l,c){for(var h=0,u=a.length;h<u;++h)if(a[h].name===l){a[h]=t,a=a.slice(0,h).concat(a.slice(h+1));break}return c!=null&&a.push({name:l,value:c}),a}n.dispatch=e,Object.defineProperty(n,"__esModule",{value:!0})})});var xv=Mf((J6,mv)=>{var w2=fv().dispatch,Kp=Math.PI/180,M2={archimedean:pv,rectangular:D2},kl=64,lf=2048;mv.exports=function(){var n=[256,256],t=S2,e=E2,i=T2,r=dv,s=dv,o=A2,a=pv,l=[],c=1/0,h=w2("word","end"),u=null,f=Math.random,p=()=>(~~(f()*6)-3)*30,m={},b=N2;m.canvas=function(y){return arguments.length?(b=Jr(y),m):b},m.start=function(){var y=v(b()),P=L2((n[0]>>5)*n[1]),S=null,D=l.length,w=-1,F=[],d=l.map(function(_,M){return _.text=t.call(this,_,M),_.font=e.call(this,_,M),_.style=r.call(this,_,M),_.weight=s.call(this,_,M),_.rotate=p.call(this,_,M),_.size=~~i.call(this,_,M),_.padding=o.call(this,_,M),_}).sort(function(_,M){return M.size-_.size});return u&&clearInterval(u),u=setInterval(x,0),x(),m;function x(){for(var _=Date.now();Date.now()-_<c&&++w<D&&u;){var M=d[w];M.x=n[0]*(f()+.5)>>1,M.y=n[1]*(f()+.5)>>1,C2(y,M,d,w),M.hasText&&g(P,M,S)&&(F.push(M),h.call("word",m,M),S?P2(S,M):S=[{x:M.x+M.x0,y:M.y+M.y0},{x:M.x+M.x1,y:M.y+M.y1}],M.x-=n[0]>>1,M.y-=n[1]>>1)}w>=D&&(m.stop(),h.call("end",m,F,S))}},m.stop=function(){u&&(clearInterval(u),u=null);for(let y of l)delete y.sprite;return m};function v(y){let P=y.getContext("2d",{willReadFrequently:!0});y.width=y.height=1;let S=Math.sqrt(P.getImageData(0,0,1,1).data.length>>2);return y.width=(kl<<5)/S,y.height=lf/S,P.fillStyle=P.strokeStyle="red",{context:P,ratio:S}}function g(y,P,S){for(var D=[{x:0,y:0},{x:n[0],y:n[1]}],w=P.x,F=P.y,d=Math.sqrt(n[0]*n[0]+n[1]*n[1]),x=a(n),_=f()<.5?1:-1,M=-_,E,R,L;(E=x(M+=_))&&(R=~~E[0],L=~~E[1],!(Math.min(Math.abs(R),Math.abs(L))>=d));)if(P.x=w+R,P.y=F+L,!(P.x+P.x0<0||P.y+P.y0<0||P.x+P.x1>n[0]||P.y+P.y1>n[1])&&(!S||I2(P,S))&&!R2(P,y,n[0])){for(var I=P.sprite,N=P.width>>5,O=n[0]>>5,U=P.x-(N<<4),z=U&127,X=32-z,$=P.y1-P.y0,tt=(P.y+P.y0)*O+(U>>5),it,ht=0;ht<$;ht++){it=0;for(var rt=0;rt<=N;rt++)y[tt+rt]|=it<<X|(rt<N?(it=I[ht*N+rt])>>>z:0);tt+=O}return!0}return!1}return m.timeInterval=function(y){return arguments.length?(c=y??1/0,m):c},m.words=function(y){return arguments.length?(l=y,m):l},m.size=function(y){return arguments.length?(n=[+y[0],+y[1]],m):n},m.font=function(y){return arguments.length?(e=Jr(y),m):e},m.fontStyle=function(y){return arguments.length?(r=Jr(y),m):r},m.fontWeight=function(y){return arguments.length?(s=Jr(y),m):s},m.rotate=function(y){return arguments.length?(p=Jr(y),m):p},m.text=function(y){return arguments.length?(t=Jr(y),m):t},m.spiral=function(y){return arguments.length?(a=M2[y]||y,m):a},m.fontSize=function(y){return arguments.length?(i=Jr(y),m):i},m.padding=function(y){return arguments.length?(o=Jr(y),m):o},m.random=function(y){return arguments.length?(f=y,m):f},m.on=function(){var y=h.on.apply(h,arguments);return y===h?m:y},m};function S2(n){return n.text}function E2(){return"serif"}function dv(){return"normal"}function T2(n){return Math.sqrt(n.value)}function A2(){return 1}function C2(n,t,e,i){if(!t.sprite){var r=n.context,s=n.ratio;r.clearRect(0,0,(kl<<5)/s,lf/s);var o=0,a=0,l=0,c=e.length;for(--i;++i<c;){t=e[i],r.save(),r.font=t.style+" "+t.weight+" "+~~((t.size+1)/s)+"px "+t.font;let M=r.measureText(t.text),E=-Math.floor(M.width/2),R=(M.width+1)*s,L=t.size<<1;if(t.rotate){var h=Math.sin(t.rotate*Kp),u=Math.cos(t.rotate*Kp),f=R*u,p=R*h,m=L*u,b=L*h;R=Math.max(Math.abs(f+b),Math.abs(f-b))+31>>5<<5,L=~~Math.max(Math.abs(p+m),Math.abs(p-m))}else R=R+31>>5<<5;if(L>l&&(l=L),o+R>=kl<<5&&(o=0,a+=l,l=0),a+L>=lf)break;r.translate((o+(R>>1))/s,(a+(L>>1))/s),t.rotate&&r.rotate(t.rotate*Kp),r.fillText(t.text,E,0),t.padding&&(r.lineWidth=2*t.padding,r.strokeText(t.text,E,0)),r.restore(),t.width=R,t.height=L,t.xoff=o,t.yoff=a,t.x1=R>>1,t.y1=L>>1,t.x0=-t.x1,t.y0=-t.y1,t.hasText=!0,o+=R}for(var v=r.getImageData(0,0,(kl<<5)/s,lf/s).data,g=[];--i>=0;)if(t=e[i],!!t.hasText){for(var y=t.width,P=y>>5,S=t.y1-t.y0,D=0;D<S*P;D++)g[D]=0;if(o=t.xoff,o==null)return;a=t.yoff;for(var w=0,F=-1,d=0;d<S;d++){for(var D=0;D<y;D++){var x=P*d+(D>>5),_=v[(a+d)*(kl<<5)+(o+D)<<2]?1<<31-D%32:0;g[x]|=_,w|=_}w?F=d:(t.y0++,S--,d--,a++)}t.y1=t.y0+F,t.sprite=g.slice(0,(t.y1-t.y0)*P)}}}function R2(n,t,e){e>>=5;for(var i=n.sprite,r=n.width>>5,s=n.x-(r<<4),o=s&127,a=32-o,l=n.y1-n.y0,c=(n.y+n.y0)*e+(s>>5),h,u=0;u<l;u++){h=0;for(var f=0;f<=r;f++)if((h<<a|(f<r?(h=i[u*r+f])>>>o:0))&t[c+f])return!0;c+=e}return!1}function P2(n,t){var e=n[0],i=n[1];t.x+t.x0<e.x&&(e.x=t.x+t.x0),t.y+t.y0<e.y&&(e.y=t.y+t.y0),t.x+t.x1>i.x&&(i.x=t.x+t.x1),t.y+t.y1>i.y&&(i.y=t.y+t.y1)}function I2(n,t){return n.x+n.x1>t[0].x&&n.x+n.x0<t[1].x&&n.y+n.y1>t[0].y&&n.y+n.y0<t[1].y}function pv(n){var t=n[0]/n[1];return function(e){return[t*(e*=.1)*Math.cos(e),e*Math.sin(e)]}}function D2(n){var t=4,e=t*n[0]/n[1],i=0,r=0;return function(s){var o=s<0?-1:1;switch(Math.sqrt(1+4*o*s)-o&3){case 0:i+=e;break;case 1:r+=t;break;case 2:i-=e;break;default:r-=t;break}return[i,r]}}function L2(n){for(var t=[],e=-1;++e<n;)t[e]=0;return t}function N2(){return document.createElement("canvas")}function Jr(n){return typeof n=="function"?n:function(){return n}}});var UP={};k1(UP,{BarChart:()=>Yo,DOM:()=>Bi,DOMTable:()=>pc,DimNum:()=>jt,Histogram:()=>Ko,IndexSet:()=>js,LineChart:()=>$o,Matrix:()=>wi,ONE:()=>_v,PacioliBarChartComponent:()=>la,PacioliBoole:()=>Ar,PacioliContext:()=>hn,PacioliControlsComponent:()=>Xl,PacioliCoordinates:()=>ir,PacioliHistogramComponent:()=>ca,PacioliHistogramOptionsComponent:()=>ua,PacioliInputsComponent:()=>oa,PacioliLineChartComponent:()=>aa,PacioliList:()=>Rr,PacioliMatrixComponent:()=>xa,PacioliPieChartComponent:()=>ha,PacioliScatterPlotComponent:()=>fa,PacioliSceneComponent:()=>sa,PacioliString:()=>Cr,PacioliTableComponent:()=>ma,PacioliTuple:()=>Fi,PacioliValueComponent:()=>pa,PacioliWordCloudComponent:()=>da,PieChart:()=>Zo,ScatterPlot:()=>jo,Shape:()=>he,Space:()=>No,WordCloud:()=>Jo,_base_array_array_get:()=>Sy,_base_array_array_put:()=>Ey,_base_array_array_size:()=>Ty,_base_array_make_array:()=>My,_base_base__empty_ref:()=>Km,_base_base__new_ref:()=>jm,_base_base__ref_get:()=>Qm,_base_base__ref_set:()=>Jm,_base_base_apply:()=>$m,_base_base_equal:()=>yi,_base_base_error:()=>e0,_base_base_from_just:()=>s0,_base_base_identity:()=>Zm,_base_base_is_nothing:()=>r0,_base_base_just:()=>t0,_base_base_not:()=>o0,_base_base_not_equal:()=>a0,_base_base_nothing:()=>i0,_base_base_try_catch:()=>n0,_base_base_tuple:()=>Ym,_base_io_print:()=>Ay,_base_list_append:()=>am,_base_list_cons:()=>ky,_base_list_contains:()=>Vy,_base_list_empty_list:()=>zy,_base_list_fold_list:()=>Fy,_base_list_head:()=>Oy,_base_list_list_size:()=>Uy,_base_list_loop_list:()=>Ny,_base_list_map_list:()=>Ry,_base_list_naturals:()=>Ly,_base_list_nth:()=>Dy,_base_list_reverse:()=>Py,_base_list_sort_list:()=>By,_base_list_tail:()=>Iy,_base_list_zip:()=>Cy,_base_map_empty_map:()=>Hy,_base_map_keys:()=>Xy,_base_map_lookup:()=>Gy,_base_map_store:()=>Wy,_base_matrix_abs:()=>ry,_base_matrix_abs_min:()=>qv,_base_matrix_bottom:()=>Ov,_base_matrix_cbrt:()=>py,_base_matrix_ceiling:()=>ey,_base_matrix_cholesky_decomposition:()=>vy,_base_matrix_column:()=>Ev,_base_matrix_column_domain:()=>Tv,_base_matrix_column_unit:()=>Av,_base_matrix_cos:()=>Jv,_base_matrix_dim_div:()=>Bv,_base_matrix_dim_inv:()=>em,_base_matrix_div:()=>$v,_base_matrix_divide:()=>Vv,_base_matrix_eigenvalue_decomposition:()=>gy,_base_matrix_eigenvalue_list:()=>_y,_base_matrix_exp:()=>ay,_base_matrix_expt:()=>sy,_base_matrix_floor:()=>ty,_base_matrix_gcd:()=>zv,_base_matrix_get:()=>Rv,_base_matrix_get_num:()=>Cv,_base_matrix_greater:()=>hy,_base_matrix_greater_eq:()=>fy,_base_matrix_index_less:()=>Sv,_base_matrix_is_zero:()=>bv,_base_matrix_left_identity:()=>tm,_base_matrix_less:()=>cy,_base_matrix_less_eq:()=>uy,_base_matrix_ln:()=>ly,_base_matrix_log:()=>oy,_base_matrix_magnitude:()=>yv,_base_matrix_make_matrix:()=>Pv,_base_matrix_max:()=>Zv,_base_matrix_mexpt:()=>sm,_base_matrix_min:()=>jv,_base_matrix_minus:()=>Hv,_base_matrix_mmult:()=>ea,_base_matrix_mod:()=>Xv,_base_matrix_multiply:()=>kv,_base_matrix_negative:()=>im,_base_matrix_negative_support:()=>Nv,_base_matrix_plu_decomposition:()=>xy,_base_matrix_positive_support:()=>Lv,_base_matrix_qr_decomposition:()=>my,_base_matrix_random:()=>yy,_base_matrix_ranking:()=>wy,_base_matrix_reciprocal:()=>zl,_base_matrix_rem:()=>Yv,_base_matrix_right_identity:()=>Fv,_base_matrix_round:()=>iy,_base_matrix_row:()=>Qp,_base_matrix_row_domain:()=>Mv,_base_matrix_row_unit:()=>wv,_base_matrix_rscale:()=>Gv,_base_matrix_scalar_unit:()=>vv,_base_matrix_scale:()=>df,_base_matrix_scale_down:()=>rm,_base_matrix_signum:()=>Iv,_base_matrix_sin:()=>Kv,_base_matrix_singular_value_list:()=>om,_base_matrix_solve:()=>by,_base_matrix_sqrt:()=>dy,_base_matrix_sum:()=>nm,_base_matrix_support:()=>Dv,_base_matrix_tan:()=>Qv,_base_matrix_top:()=>Uv,_base_matrix_total:()=>Wv,_base_matrix_transpose:()=>Ws,_base_matrix_truncate:()=>ny,_base_set_empty_set:()=>qy,_base_set_loop_set:()=>$y,_base_set_set_size:()=>Yy,_base_string_char_at:()=>Qy,_base_string_compare_string:()=>jy,_base_string_concatenate:()=>Ky,_base_string_format:()=>r1,_base_string_pad:()=>e1,_base_string_parse_num:()=>i1,_base_string_split_string:()=>Jy,_base_string_string_length:()=>t1,_base_string_trim:()=>n1,_base_string_unit2string:()=>Zy,_base_system__acos:()=>d0,_base_system__add_mut:()=>h0,_base_system__adjoin_mut:()=>ac,_base_system__asin:()=>f0,_base_system__atan:()=>p0,_base_system__atan2:()=>m0,_base_system__mapnz:()=>x0,_base_system__nr_decimals:()=>g0,_base_system__num2string:()=>y0,_base_system__precision:()=>b0,_base_system__set_nr_decimals:()=>_0,_base_system__set_precision:()=>v0,_base_system__skip:()=>u0,_base_system__system_time:()=>w0,_bignum_bignum__bignum_precision:()=>m1,_bignum_bignum__set_bignum_precision:()=>x1,_bignum_bignum_bignum_add:()=>l1,_bignum_bignum_bignum_compare:()=>p1,_bignum_bignum_bignum_divide:()=>h1,_bignum_bignum_bignum_multiply:()=>u1,_bignum_bignum_bignum_power:()=>d1,_bignum_bignum_bignum_sqrt:()=>f1,_bignum_bignum_bignum_subtract:()=>c1,_bignum_bignum_make_bignum:()=>a1,_const:()=>Df,_coords:()=>Gm,_dimnum:()=>km,_index:()=>Wm,_mat:()=>Vm,_unitmat:()=>zm,_uvec:()=>Hm,compute__base_system__runtime_environment:()=>c0,conversionFactor:()=>to,convertUnit:()=>P0,fetchIndex:()=>os,fetchValue:()=>ba,findNonZero:()=>rr,fun:()=>R0,list:()=>D0,num:()=>ls,parseDimNum:()=>gc,parseUnit:()=>ye,si:()=>Om,string:()=>_c,tagList:()=>Re,tagSet:()=>Qs,tuple:()=>I0,unit:()=>Ks,value:()=>xc});var z1=/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i,Sf=Math.ceil,Qn=Math.floor,Pn="[BigNumber Error] ",Pm=Pn+"Number primitive has more than 15 significant digits: ",vi=1e14,Jt=14,Ef=9007199254740991,Tf=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13],Sr=1e7,je=1e9;function Lm(n){var t,e,i,r=y.prototype={constructor:y,toString:null,valueOf:null},s=new y(1),o=20,a=4,l=-7,c=21,h=-1e7,u=1e7,f=!1,p=1,m=0,b={prefix:"",groupSize:3,secondaryGroupSize:0,groupSeparator:",",decimalSeparator:".",fractionGroupSize:0,fractionGroupSeparator:"\xA0",suffix:""},v="0123456789abcdefghijklmnopqrstuvwxyz",g=!0;function y(d,x){var _,M,E,R,L,I,N,O,U=this;if(!(U instanceof y))return new y(d,x);if(x==null){if(d&&d._isBigNumber===!0){U.s=d.s,!d.c||d.e>u?U.c=U.e=null:d.e<h?U.c=[U.e=0]:(U.e=d.e,U.c=d.c.slice());return}if((I=typeof d=="number")&&d*0==0){if(U.s=1/d<0?(d=-d,-1):1,d===~~d){for(R=0,L=d;L>=10;L/=10,R++);R>u?U.c=U.e=null:(U.e=R,U.c=[d]);return}O=String(d)}else{if(!z1.test(O=String(d)))return i(U,O,I);U.s=O.charCodeAt(0)==45?(O=O.slice(1),-1):1}(R=O.indexOf("."))>-1&&(O=O.replace(".","")),(L=O.search(/e/i))>0?(R<0&&(R=L),R+=+O.slice(L+1),O=O.substring(0,L)):R<0&&(R=O.length)}else{if(Ce(x,2,v.length,"Base"),x==10&&g)return U=new y(d),w(U,o+U.e+1,a);if(O=String(d),I=typeof d=="number"){if(d*0!=0)return i(U,O,I,x);if(U.s=1/d<0?(O=O.slice(1),-1):1,y.DEBUG&&O.replace(/^0\.0*|\./,"").length>15)throw Error(Pm+d)}else U.s=O.charCodeAt(0)===45?(O=O.slice(1),-1):1;for(_=v.slice(0,x),R=L=0,N=O.length;L<N;L++)if(_.indexOf(M=O.charAt(L))<0){if(M=="."){if(L>R){R=N;continue}}else if(!E&&(O==O.toUpperCase()&&(O=O.toLowerCase())||O==O.toLowerCase()&&(O=O.toUpperCase()))){E=!0,L=-1,R=0;continue}return i(U,String(d),I,x)}I=!1,O=e(O,x,10,U.s),(R=O.indexOf("."))>-1?O=O.replace(".",""):R=O.length}for(L=0;O.charCodeAt(L)===48;L++);for(N=O.length;O.charCodeAt(--N)===48;);if(O=O.slice(L,++N)){if(N-=L,I&&y.DEBUG&&N>15&&(d>Ef||d!==Qn(d)))throw Error(Pm+U.s*d);if((R=R-L-1)>u)U.c=U.e=null;else if(R<h)U.c=[U.e=0];else{if(U.e=R,U.c=[],L=(R+1)%Jt,R<0&&(L+=Jt),L<N){for(L&&U.c.push(+O.slice(0,L)),N-=Jt;L<N;)U.c.push(+O.slice(L,L+=Jt));L=Jt-(O=O.slice(L)).length}else L-=N;for(;L--;O+="0");U.c.push(+O)}}else U.c=[U.e=0]}y.clone=Lm,y.ROUND_UP=0,y.ROUND_DOWN=1,y.ROUND_CEIL=2,y.ROUND_FLOOR=3,y.ROUND_HALF_UP=4,y.ROUND_HALF_DOWN=5,y.ROUND_HALF_EVEN=6,y.ROUND_HALF_CEIL=7,y.ROUND_HALF_FLOOR=8,y.EUCLID=9,y.config=y.set=function(d){var x,_;if(d!=null)if(typeof d=="object"){if(d.hasOwnProperty(x="DECIMAL_PLACES")&&(_=d[x],Ce(_,0,je,x),o=_),d.hasOwnProperty(x="ROUNDING_MODE")&&(_=d[x],Ce(_,0,8,x),a=_),d.hasOwnProperty(x="EXPONENTIAL_AT")&&(_=d[x],_&&_.pop?(Ce(_[0],-je,0,x),Ce(_[1],0,je,x),l=_[0],c=_[1]):(Ce(_,-je,je,x),l=-(c=_<0?-_:_))),d.hasOwnProperty(x="RANGE"))if(_=d[x],_&&_.pop)Ce(_[0],-je,-1,x),Ce(_[1],1,je,x),h=_[0],u=_[1];else if(Ce(_,-je,je,x),_)h=-(u=_<0?-_:_);else throw Error(Pn+x+" cannot be zero: "+_);if(d.hasOwnProperty(x="CRYPTO"))if(_=d[x],_===!!_)if(_)if(typeof crypto<"u"&&crypto&&(crypto.getRandomValues||crypto.randomBytes))f=_;else throw f=!_,Error(Pn+"crypto unavailable");else f=_;else throw Error(Pn+x+" not true or false: "+_);if(d.hasOwnProperty(x="MODULO_MODE")&&(_=d[x],Ce(_,0,9,x),p=_),d.hasOwnProperty(x="POW_PRECISION")&&(_=d[x],Ce(_,0,je,x),m=_),d.hasOwnProperty(x="FORMAT"))if(_=d[x],typeof _=="object")b=_;else throw Error(Pn+x+" not an object: "+_);if(d.hasOwnProperty(x="ALPHABET"))if(_=d[x],typeof _=="string"&&!/^.?$|[+\-.\s]|(.).*\1/.test(_))g=_.slice(0,10)=="0123456789",v=_;else throw Error(Pn+x+" invalid: "+_)}else throw Error(Pn+"Object expected: "+d);return{DECIMAL_PLACES:o,ROUNDING_MODE:a,EXPONENTIAL_AT:[l,c],RANGE:[h,u],CRYPTO:f,MODULO_MODE:p,POW_PRECISION:m,FORMAT:b,ALPHABET:v}},y.isBigNumber=function(d){if(!d||d._isBigNumber!==!0)return!1;if(!y.DEBUG)return!0;var x,_,M=d.c,E=d.e,R=d.s;t:if({}.toString.call(M)=="[object Array]"){if((R===1||R===-1)&&E>=-je&&E<=je&&E===Qn(E)){if(M[0]===0){if(E===0&&M.length===1)return!0;break t}if(x=(E+1)%Jt,x<1&&(x+=Jt),String(M[0]).length==x){for(x=0;x<M.length;x++)if(_=M[x],_<0||_>=vi||_!==Qn(_))break t;if(_!==0)return!0}}}else if(M===null&&E===null&&(R===null||R===1||R===-1))return!0;throw Error(Pn+"Invalid BigNumber: "+d)},y.maximum=y.max=function(){return S(arguments,-1)},y.minimum=y.min=function(){return S(arguments,1)},y.random=(function(){var d=9007199254740992,x=Math.random()*d&2097151?function(){return Qn(Math.random()*d)}:function(){return(Math.random()*1073741824|0)*8388608+(Math.random()*8388608|0)};return function(_){var M,E,R,L,I,N=0,O=[],U=new y(s);if(_==null?_=o:Ce(_,0,je),L=Sf(_/Jt),f)if(crypto.getRandomValues){for(M=crypto.getRandomValues(new Uint32Array(L*=2));N<L;)I=M[N]*131072+(M[N+1]>>>11),I>=9e15?(E=crypto.getRandomValues(new Uint32Array(2)),M[N]=E[0],M[N+1]=E[1]):(O.push(I%1e14),N+=2);N=L/2}else if(crypto.randomBytes){for(M=crypto.randomBytes(L*=7);N<L;)I=(M[N]&31)*281474976710656+M[N+1]*1099511627776+M[N+2]*4294967296+M[N+3]*16777216+(M[N+4]<<16)+(M[N+5]<<8)+M[N+6],I>=9e15?crypto.randomBytes(7).copy(M,N):(O.push(I%1e14),N+=7);N=L/7}else throw f=!1,Error(Pn+"crypto unavailable");if(!f)for(;N<L;)I=x(),I<9e15&&(O[N++]=I%1e14);for(L=O[--N],_%=Jt,L&&_&&(I=Tf[Jt-_],O[N]=Qn(L/I)*I);O[N]===0;O.pop(),N--);if(N<0)O=[R=0];else{for(R=-1;O[0]===0;O.splice(0,1),R-=Jt);for(N=1,I=O[0];I>=10;I/=10,N++);N<Jt&&(R-=Jt-N)}return U.e=R,U.c=O,U}})(),y.sum=function(){for(var d=1,x=arguments,_=new y(x[0]);d<x.length;)_=_.plus(x[d++]);return _},e=(function(){var d="0123456789";function x(_,M,E,R){for(var L,I=[0],N,O=0,U=_.length;O<U;){for(N=I.length;N--;I[N]*=M);for(I[0]+=R.indexOf(_.charAt(O++)),L=0;L<I.length;L++)I[L]>E-1&&(I[L+1]==null&&(I[L+1]=0),I[L+1]+=I[L]/E|0,I[L]%=E)}return I.reverse()}return function(_,M,E,R,L){var I,N,O,U,z,X,$,tt,it=_.indexOf("."),ht=o,rt=a;for(it>=0&&(U=m,m=0,_=_.replace(".",""),tt=new y(M),X=tt.pow(_.length-it),m=U,tt.c=x(er(Jn(X.c),X.e,"0"),10,E,d),tt.e=tt.c.length),$=x(_,M,E,L?(I=v,d):(I=d,v)),O=U=$.length;$[--U]==0;$.pop());if(!$[0])return I.charAt(0);if(it<0?--O:(X.c=$,X.e=O,X.s=R,X=t(X,tt,ht,rt,E),$=X.c,z=X.r,O=X.e),N=O+ht+1,it=$[N],U=E/2,z=z||N<0||$[N+1]!=null,z=rt<4?(it!=null||z)&&(rt==0||rt==(X.s<0?3:2)):it>U||it==U&&(rt==4||z||rt==6&&$[N-1]&1||rt==(X.s<0?8:7)),N<1||!$[0])_=z?er(I.charAt(1),-ht,I.charAt(0)):I.charAt(0);else{if($.length=N,z)for(--E;++$[--N]>E;)$[N]=0,N||(++O,$=[1].concat($));for(U=$.length;!$[--U];);for(it=0,_="";it<=U;_+=I.charAt($[it++]));_=er(_,O,I.charAt(0))}return _}})(),t=(function(){function d(M,E,R){var L,I,N,O,U=0,z=M.length,X=E%Sr,$=E/Sr|0;for(M=M.slice();z--;)N=M[z]%Sr,O=M[z]/Sr|0,L=$*N+O*X,I=X*N+L%Sr*Sr+U,U=(I/R|0)+(L/Sr|0)+$*O,M[z]=I%R;return U&&(M=[U].concat(M)),M}function x(M,E,R,L){var I,N;if(R!=L)N=R>L?1:-1;else for(I=N=0;I<R;I++)if(M[I]!=E[I]){N=M[I]>E[I]?1:-1;break}return N}function _(M,E,R,L){for(var I=0;R--;)M[R]-=I,I=M[R]<E[R]?1:0,M[R]=I*L+M[R]-E[R];for(;!M[0]&&M.length>1;M.splice(0,1));}return function(M,E,R,L,I){var N,O,U,z,X,$,tt,it,ht,rt,q,K,ft,lt,mt,pt,Bt,wt=M.s==E.s?1:-1,vt=M.c,G=E.c;if(!vt||!vt[0]||!G||!G[0])return new y(!M.s||!E.s||(vt?G&&vt[0]==G[0]:!G)?NaN:vt&&vt[0]==0||!G?wt*0:wt/0);for(it=new y(wt),ht=it.c=[],O=M.e-E.e,wt=R+O+1,I||(I=vi,O=ti(M.e/Jt)-ti(E.e/Jt),wt=wt/Jt|0),U=0;G[U]==(vt[U]||0);U++);if(G[U]>(vt[U]||0)&&O--,wt<0)ht.push(1),z=!0;else{for(lt=vt.length,pt=G.length,U=0,wt+=2,X=Qn(I/(G[0]+1)),X>1&&(G=d(G,X,I),vt=d(vt,X,I),pt=G.length,lt=vt.length),ft=pt,rt=vt.slice(0,pt),q=rt.length;q<pt;rt[q++]=0);Bt=G.slice(),Bt=[0].concat(Bt),mt=G[0],G[1]>=I/2&&mt++;do{if(X=0,N=x(G,rt,pt,q),N<0){if(K=rt[0],pt!=q&&(K=K*I+(rt[1]||0)),X=Qn(K/mt),X>1)for(X>=I&&(X=I-1),$=d(G,X,I),tt=$.length,q=rt.length;x($,rt,tt,q)==1;)X--,_($,pt<tt?Bt:G,tt,I),tt=$.length,N=1;else X==0&&(N=X=1),$=G.slice(),tt=$.length;if(tt<q&&($=[0].concat($)),_(rt,$,q,I),q=rt.length,N==-1)for(;x(G,rt,pt,q)<1;)X++,_(rt,pt<q?Bt:G,q,I),q=rt.length}else N===0&&(X++,rt=[0]);ht[U++]=X,rt[0]?rt[q++]=vt[ft]||0:(rt=[vt[ft]],q=1)}while((ft++<lt||rt[0]!=null)&&wt--);z=rt[0]!=null,ht[0]||ht.splice(0,1)}if(I==vi){for(U=1,wt=ht[0];wt>=10;wt/=10,U++);w(it,R+(it.e=U+O*Jt-1)+1,L,z)}else it.e=O,it.r=+z;return it}})();function P(d,x,_,M){var E,R,L,I,N;if(_==null?_=a:Ce(_,0,8),!d.c)return d.toString();if(E=d.c[0],L=d.e,x==null)N=Jn(d.c),N=M==1||M==2&&(L<=l||L>=c)?Jl(N,L):er(N,L,"0");else if(d=w(new y(d),x,_),R=d.e,N=Jn(d.c),I=N.length,M==1||M==2&&(x<=R||R<=l)){for(;I<x;N+="0",I++);N=Jl(N,R)}else if(x-=L+(M===2&&R>L),N=er(N,R,"0"),R+1>I){if(--x>0)for(N+=".";x--;N+="0");}else if(x+=R-I,x>0)for(R+1==I&&(N+=".");x--;N+="0");return d.s<0&&E?"-"+N:N}function S(d,x){for(var _,M,E=1,R=new y(d[0]);E<d.length;E++)M=new y(d[E]),(!M.s||(_=is(R,M))===x||_===0&&R.s===x)&&(R=M);return R}function D(d,x,_){for(var M=1,E=x.length;!x[--E];x.pop());for(E=x[0];E>=10;E/=10,M++);return(_=M+_*Jt-1)>u?d.c=d.e=null:_<h?d.c=[d.e=0]:(d.e=_,d.c=x),d}i=(function(){var d=/^(-?)0([xbo])(?=\w[\w.]*$)/i,x=/^([^.]+)\.$/,_=/^\.([^.]+)$/,M=/^-?(Infinity|NaN)$/,E=/^\s*\+(?=[\w.])|^\s+|\s+$/g;return function(R,L,I,N){var O,U=I?L:L.replace(E,"");if(M.test(U))R.s=isNaN(U)?null:U<0?-1:1;else{if(!I&&(U=U.replace(d,function(z,X,$){return O=($=$.toLowerCase())=="x"?16:$=="b"?2:8,!N||N==O?X:z}),N&&(O=N,U=U.replace(x,"$1").replace(_,"0.$1")),L!=U))return new y(U,O);if(y.DEBUG)throw Error(Pn+"Not a"+(N?" base "+N:"")+" number: "+L);R.s=null}R.c=R.e=null}})();function w(d,x,_,M){var E,R,L,I,N,O,U,z=d.c,X=Tf;if(z){t:{for(E=1,I=z[0];I>=10;I/=10,E++);if(R=x-E,R<0)R+=Jt,L=x,N=z[O=0],U=Qn(N/X[E-L-1]%10);else if(O=Sf((R+1)/Jt),O>=z.length)if(M){for(;z.length<=O;z.push(0));N=U=0,E=1,R%=Jt,L=R-Jt+1}else break t;else{for(N=I=z[O],E=1;I>=10;I/=10,E++);R%=Jt,L=R-Jt+E,U=L<0?0:Qn(N/X[E-L-1]%10)}if(M=M||x<0||z[O+1]!=null||(L<0?N:N%X[E-L-1]),M=_<4?(U||M)&&(_==0||_==(d.s<0?3:2)):U>5||U==5&&(_==4||M||_==6&&(R>0?L>0?N/X[E-L]:0:z[O-1])%10&1||_==(d.s<0?8:7)),x<1||!z[0])return z.length=0,M?(x-=d.e+1,z[0]=X[(Jt-x%Jt)%Jt],d.e=-x||0):z[0]=d.e=0,d;if(R==0?(z.length=O,I=1,O--):(z.length=O+1,I=X[Jt-R],z[O]=L>0?Qn(N/X[E-L]%X[L])*I:0),M)for(;;)if(O==0){for(R=1,L=z[0];L>=10;L/=10,R++);for(L=z[0]+=I,I=1;L>=10;L/=10,I++);R!=I&&(d.e++,z[0]==vi&&(z[0]=1));break}else{if(z[O]+=I,z[O]!=vi)break;z[O--]=0,I=1}for(R=z.length;z[--R]===0;z.pop());}d.e>u?d.c=d.e=null:d.e<h&&(d.c=[d.e=0])}return d}function F(d){var x,_=d.e;return _===null?d.toString():(x=Jn(d.c),x=_<=l||_>=c?Jl(x,_):er(x,_,"0"),d.s<0?"-"+x:x)}return r.absoluteValue=r.abs=function(){var d=new y(this);return d.s<0&&(d.s=1),d},r.comparedTo=function(d,x){return is(this,new y(d,x))},r.decimalPlaces=r.dp=function(d,x){var _,M,E,R=this;if(d!=null)return Ce(d,0,je),x==null?x=a:Ce(x,0,8),w(new y(R),d+R.e+1,x);if(!(_=R.c))return null;if(M=((E=_.length-1)-ti(this.e/Jt))*Jt,E=_[E])for(;E%10==0;E/=10,M--);return M<0&&(M=0),M},r.dividedBy=r.div=function(d,x){return t(this,new y(d,x),o,a)},r.dividedToIntegerBy=r.idiv=function(d,x){return t(this,new y(d,x),0,1)},r.exponentiatedBy=r.pow=function(d,x){var _,M,E,R,L,I,N,O,U,z=this;if(d=new y(d),d.c&&!d.isInteger())throw Error(Pn+"Exponent not an integer: "+F(d));if(x!=null&&(x=new y(x)),I=d.e>14,!z.c||!z.c[0]||z.c[0]==1&&!z.e&&z.c.length==1||!d.c||!d.c[0])return U=new y(Math.pow(+F(z),I?d.s*(2-Kl(d)):+F(d))),x?U.mod(x):U;if(N=d.s<0,x){if(x.c?!x.c[0]:!x.s)return new y(NaN);M=!N&&z.isInteger()&&x.isInteger(),M&&(z=z.mod(x))}else{if(d.e>9&&(z.e>0||z.e<-1||(z.e==0?z.c[0]>1||I&&z.c[1]>=24e7:z.c[0]<8e13||I&&z.c[0]<=9999975e7)))return R=z.s<0&&Kl(d)?-0:0,z.e>-1&&(R=1/R),new y(N?1/R:R);m&&(R=Sf(m/Jt+2))}for(I?(_=new y(.5),N&&(d.s=1),O=Kl(d)):(E=Math.abs(+F(d)),O=E%2),U=new y(s);;){if(O){if(U=U.times(z),!U.c)break;R?U.c.length>R&&(U.c.length=R):M&&(U=U.mod(x))}if(E){if(E=Qn(E/2),E===0)break;O=E%2}else if(d=d.times(_),w(d,d.e+1,1),d.e>14)O=Kl(d);else{if(E=+F(d),E===0)break;O=E%2}z=z.times(z),R?z.c&&z.c.length>R&&(z.c.length=R):M&&(z=z.mod(x))}return M?U:(N&&(U=s.div(U)),x?U.mod(x):R?w(U,m,a,L):U)},r.integerValue=function(d){var x=new y(this);return d==null?d=a:Ce(d,0,8),w(x,x.e+1,d)},r.isEqualTo=r.eq=function(d,x){return is(this,new y(d,x))===0},r.isFinite=function(){return!!this.c},r.isGreaterThan=r.gt=function(d,x){return is(this,new y(d,x))>0},r.isGreaterThanOrEqualTo=r.gte=function(d,x){return(x=is(this,new y(d,x)))===1||x===0},r.isInteger=function(){return!!this.c&&ti(this.e/Jt)>this.c.length-2},r.isLessThan=r.lt=function(d,x){return is(this,new y(d,x))<0},r.isLessThanOrEqualTo=r.lte=function(d,x){return(x=is(this,new y(d,x)))===-1||x===0},r.isNaN=function(){return!this.s},r.isNegative=function(){return this.s<0},r.isPositive=function(){return this.s>0},r.isZero=function(){return!!this.c&&this.c[0]==0},r.minus=function(d,x){var _,M,E,R,L=this,I=L.s;if(d=new y(d,x),x=d.s,!I||!x)return new y(NaN);if(I!=x)return d.s=-x,L.plus(d);var N=L.e/Jt,O=d.e/Jt,U=L.c,z=d.c;if(!N||!O){if(!U||!z)return U?(d.s=-x,d):new y(z?L:NaN);if(!U[0]||!z[0])return z[0]?(d.s=-x,d):new y(U[0]?L:a==3?-0:0)}if(N=ti(N),O=ti(O),U=U.slice(),I=N-O){for((R=I<0)?(I=-I,E=U):(O=N,E=z),E.reverse(),x=I;x--;E.push(0));E.reverse()}else for(M=(R=(I=U.length)<(x=z.length))?I:x,I=x=0;x<M;x++)if(U[x]!=z[x]){R=U[x]<z[x];break}if(R&&(E=U,U=z,z=E,d.s=-d.s),x=(M=z.length)-(_=U.length),x>0)for(;x--;U[_++]=0);for(x=vi-1;M>I;){if(U[--M]<z[M]){for(_=M;_&&!U[--_];U[_]=x);--U[_],U[M]+=vi}U[M]-=z[M]}for(;U[0]==0;U.splice(0,1),--O);return U[0]?D(d,U,O):(d.s=a==3?-1:1,d.c=[d.e=0],d)},r.modulo=r.mod=function(d,x){var _,M,E=this;return d=new y(d,x),!E.c||!d.s||d.c&&!d.c[0]?new y(NaN):!d.c||E.c&&!E.c[0]?new y(E):(p==9?(M=d.s,d.s=1,_=t(E,d,0,3),d.s=M,_.s*=M):_=t(E,d,0,p),d=E.minus(_.times(d)),!d.c[0]&&p==1&&(d.s=E.s),d)},r.multipliedBy=r.times=function(d,x){var _,M,E,R,L,I,N,O,U,z,X,$,tt,it,ht,rt=this,q=rt.c,K=(d=new y(d,x)).c;if(!q||!K||!q[0]||!K[0])return!rt.s||!d.s||q&&!q[0]&&!K||K&&!K[0]&&!q?d.c=d.e=d.s=null:(d.s*=rt.s,!q||!K?d.c=d.e=null:(d.c=[0],d.e=0)),d;for(M=ti(rt.e/Jt)+ti(d.e/Jt),d.s*=rt.s,N=q.length,z=K.length,N<z&&(tt=q,q=K,K=tt,E=N,N=z,z=E),E=N+z,tt=[];E--;tt.push(0));for(it=vi,ht=Sr,E=z;--E>=0;){for(_=0,X=K[E]%ht,$=K[E]/ht|0,L=N,R=E+L;R>E;)O=q[--L]%ht,U=q[L]/ht|0,I=$*O+U*X,O=X*O+I%ht*ht+tt[R]+_,_=(O/it|0)+(I/ht|0)+$*U,tt[R--]=O%it;tt[R]=_}return _?++M:tt.splice(0,1),D(d,tt,M)},r.negated=function(){var d=new y(this);return d.s=-d.s||null,d},r.plus=function(d,x){var _,M=this,E=M.s;if(d=new y(d,x),x=d.s,!E||!x)return new y(NaN);if(E!=x)return d.s=-x,M.minus(d);var R=M.e/Jt,L=d.e/Jt,I=M.c,N=d.c;if(!R||!L){if(!I||!N)return new y(E/0);if(!I[0]||!N[0])return N[0]?d:new y(I[0]?M:E*0)}if(R=ti(R),L=ti(L),I=I.slice(),E=R-L){for(E>0?(L=R,_=N):(E=-E,_=I),_.reverse();E--;_.push(0));_.reverse()}for(E=I.length,x=N.length,E-x<0&&(_=N,N=I,I=_,x=E),E=0;x;)E=(I[--x]=I[x]+N[x]+E)/vi|0,I[x]=vi===I[x]?0:I[x]%vi;return E&&(I=[E].concat(I),++L),D(d,I,L)},r.precision=r.sd=function(d,x){var _,M,E,R=this;if(d!=null&&d!==!!d)return Ce(d,1,je),x==null?x=a:Ce(x,0,8),w(new y(R),d,x);if(!(_=R.c))return null;if(E=_.length-1,M=E*Jt+1,E=_[E]){for(;E%10==0;E/=10,M--);for(E=_[0];E>=10;E/=10,M++);}return d&&R.e+1>M&&(M=R.e+1),M},r.shiftedBy=function(d){return Ce(d,-Ef,Ef),this.times("1e"+d)},r.squareRoot=r.sqrt=function(){var d,x,_,M,E,R=this,L=R.c,I=R.s,N=R.e,O=o+4,U=new y("0.5");if(I!==1||!L||!L[0])return new y(!I||I<0&&(!L||L[0])?NaN:L?R:1/0);if(I=Math.sqrt(+F(R)),I==0||I==1/0?(x=Jn(L),(x.length+N)%2==0&&(x+="0"),I=Math.sqrt(+x),N=ti((N+1)/2)-(N<0||N%2),I==1/0?x="5e"+N:(x=I.toExponential(),x=x.slice(0,x.indexOf("e")+1)+N),_=new y(x)):_=new y(I+""),_.c[0]){for(N=_.e,I=N+O,I<3&&(I=0);;)if(E=_,_=U.times(E.plus(t(R,E,O,1))),Jn(E.c).slice(0,I)===(x=Jn(_.c)).slice(0,I))if(_.e<N&&--I,x=x.slice(I-3,I+1),x=="9999"||!M&&x=="4999"){if(!M&&(w(E,E.e+o+2,0),E.times(E).eq(R))){_=E;break}O+=4,I+=4,M=1}else{(!+x||!+x.slice(1)&&x.charAt(0)=="5")&&(w(_,_.e+o+2,1),d=!_.times(_).eq(R));break}}return w(_,_.e+o+1,a,d)},r.toExponential=function(d,x){return d!=null&&(Ce(d,0,je),d++),P(this,d,x,1)},r.toFixed=function(d,x){return d!=null&&(Ce(d,0,je),d=d+this.e+1),P(this,d,x)},r.toFormat=function(d,x,_){var M,E=this;if(_==null)d!=null&&x&&typeof x=="object"?(_=x,x=null):d&&typeof d=="object"?(_=d,d=x=null):_=b;else if(typeof _!="object")throw Error(Pn+"Argument not an object: "+_);if(M=E.toFixed(d,x),E.c){var R,L=M.split("."),I=+_.groupSize,N=+_.secondaryGroupSize,O=_.groupSeparator||"",U=L[0],z=L[1],X=E.s<0,$=X?U.slice(1):U,tt=$.length;if(N&&(R=I,I=N,N=R,tt-=R),I>0&&tt>0){for(R=tt%I||I,U=$.substr(0,R);R<tt;R+=I)U+=O+$.substr(R,I);N>0&&(U+=O+$.slice(R)),X&&(U="-"+U)}M=z?U+(_.decimalSeparator||"")+((N=+_.fractionGroupSize)?z.replace(new RegExp("\\d{"+N+"}\\B","g"),"$&"+(_.fractionGroupSeparator||"")):z):U}return(_.prefix||"")+M+(_.suffix||"")},r.toFraction=function(d){var x,_,M,E,R,L,I,N,O,U,z,X,$=this,tt=$.c;if(d!=null&&(I=new y(d),!I.isInteger()&&(I.c||I.s!==1)||I.lt(s)))throw Error(Pn+"Argument "+(I.isInteger()?"out of range: ":"not an integer: ")+F(I));if(!tt)return new y($);for(x=new y(s),O=_=new y(s),M=N=new y(s),X=Jn(tt),R=x.e=X.length-$.e-1,x.c[0]=Tf[(L=R%Jt)<0?Jt+L:L],d=!d||I.comparedTo(x)>0?R>0?x:O:I,L=u,u=1/0,I=new y(X),N.c[0]=0;U=t(I,x,0,1),E=_.plus(U.times(M)),E.comparedTo(d)!=1;)_=M,M=E,O=N.plus(U.times(E=O)),N=E,x=I.minus(U.times(E=x)),I=E;return E=t(d.minus(_),M,0,1),N=N.plus(E.times(O)),_=_.plus(E.times(M)),N.s=O.s=$.s,R=R*2,z=t(O,M,R,a).minus($).abs().comparedTo(t(N,_,R,a).minus($).abs())<1?[O,M]:[N,_],u=L,z},r.toNumber=function(){return+F(this)},r.toPrecision=function(d,x){return d!=null&&Ce(d,1,je),P(this,d,x,2)},r.toString=function(d){var x,_=this,M=_.s,E=_.e;return E===null?M?(x="Infinity",M<0&&(x="-"+x)):x="NaN":(d==null?x=E<=l||E>=c?Jl(Jn(_.c),E):er(Jn(_.c),E,"0"):d===10&&g?(_=w(new y(_),o+E+1,a),x=er(Jn(_.c),_.e,"0")):(Ce(d,2,v.length,"Base"),x=e(er(Jn(_.c),E,"0"),10,d,M,!0)),M<0&&_.c[0]&&(x="-"+x)),x},r.valueOf=r.toJSON=function(){return F(this)},r._isBigNumber=!0,r[Symbol.toStringTag]="BigNumber",r[Symbol.for("nodejs.util.inspect.custom")]=r.valueOf,n!=null&&y.set(n),y}function ti(n){var t=n|0;return n>0||n===t?t:t-1}function Jn(n){for(var t,e,i=1,r=n.length,s=n[0]+"";i<r;){for(t=n[i++]+"",e=Jt-t.length;e--;t="0"+t);s+=t}for(r=s.length;s.charCodeAt(--r)===48;);return s.slice(0,r+1||1)}function is(n,t){var e,i,r=n.c,s=t.c,o=n.s,a=t.s,l=n.e,c=t.e;if(!o||!a)return null;if(e=r&&!r[0],i=s&&!s[0],e||i)return e?i?0:-a:o;if(o!=a)return o;if(e=o<0,i=l==c,!r||!s)return i?0:!r^e?1:-1;if(!i)return l>c^e?1:-1;for(a=(l=r.length)<(c=s.length)?l:c,o=0;o<a;o++)if(r[o]!=s[o])return r[o]>s[o]^e?1:-1;return l==c?0:l>c^e?1:-1}function Ce(n,t,e,i){if(n<t||n>e||n!==Qn(n))throw Error(Pn+(i||"Argument")+(typeof n=="number"?n<t||n>e?" out of range: ":" not an integer: ":" not a primitive number: ")+String(n))}function Kl(n){var t=n.c.length-1;return ti(n.e/Jt)==t&&n.c[t]%2!=0}function Jl(n,t){return(n.length>1?n.charAt(0)+"."+n.slice(1):n)+(t<0?"e":"e+")+t}function er(n,t,e){var i,r;if(t<0){for(r=e+".";++t;r+=e);n=r+n}else if(i=n.length,++t>i){for(r=e,t-=i;--t;r+=e);n+=r}else t<i&&(n=n.slice(0,t)+"."+n.slice(t));return n}var H1=Lm(),nr=H1,G1=class Cf{constructor(t,e){this.base=t,this.power=e}static fromBase(t){return new Cf(t,1)}withPower(t){return new Cf(this.base,t)}getName(){return this.base.name}toText(){return this.base.toText()+(this.power===1?"":"^"+this.power)}},Vn,en=(Vn=class{static one(){return Vn.ONE}static fromTerm(t){return new Vn(new Map([[t.getName(),t]]))}static fromBase(t){return Vn.fromTerm(G1.fromBase(t))}constructor(t){this.termMap=new Map;for(let e of t.values())e.power!==0&&this.termMap.set(e.getName(),e)}power(t){return this.termMap.get(t.name)?.power||0}terms(){return Array.from(this.termMap.values())}bases(){return Array.from(this.termMap.values()).map(t=>t.base)}equals(t){for(let e of this.termMap.values())if(e.power!==t.power(e.base))return!1;for(let e of t.termMap.values())if(e.power!==this.power(e.base))return!1;return!0}mult(t){var e=new Map;for(let i of this.termMap.values())e.set(i.getName(),i);for(let i of t.termMap.values())e.set(i.getName(),i.withPower(i.power+this.power(i.base)));return new Vn(e)}expt(t){var e=new Map;for(let i of this.termMap.values())e.set(i.getName(),i.withPower(i.power*t));return new Vn(e)}reciprocal(){return this.expt(-1)}div(t){return this.mult(t.reciprocal())}isDimensionless(){return this.termMap.size===0}toText(){let t="",e="";for(let i of this.termMap.values())i.power>0&&(t+=e+i.toText(),e="*");e="/";for(let i of this.termMap.values())i.power<0&&(t+=e+i.withPower(-i.power).toText());return t===""?"1":t}map(t){var e=new Vn(new Map);for(let r of this.termMap.values()){var i=t(r.base);e=e.mult(i.expt(r.power))}return e}fold(t,e,i){let r=Array.from(this.termMap.values());if(r.length===0){if(i===void 0)throw Error("Folding an empty unit but no default value is provided");return i}else return r.map(s=>t(s.base,s.power)).reduce(e)}},Vn.ONE=new Vn(new Map),Vn),Ke,jt=(Ke=class{constructor(t,e){this.magnitude=t,this.unit=e}static dimless(t){return new Ke(t,ae.ONE)}static fromUnit(t){return new Ke(new nr(1),t)}static fromNumber(t,e=ae.ONE){return new Ke(new nr(t),e)}static fromString(t,e=ae.ONE){return new Ke(new nr(t),e)}withUnit(t){return new Ke(this.magnitude,t)}withMagnitude(t){return new Ke(t,this.unit)}equals(t){return this.magnitude.comparedTo(t.magnitude)===0&&this.unit.equals(t.unit)}sum(t){if(!this.unit.equals(t.unit))throw new Error("Cannot sum "+this.toText()+" and "+t.toText()+" because the units differ");return new Ke(this.magnitude.plus(t.magnitude),this.unit)}scale(t){return new Ke(this.magnitude.multipliedBy(t),this.unit)}mult(t){return new Ke(this.magnitude.multipliedBy(t.magnitude),this.unit.mult(t.unit))}expt(t){return new Ke(this.magnitude.exponentiatedBy(t),this.unit.expt(t))}reciprocal(){return this.expt(-1)}div(t){return this.mult(t.reciprocal())}round(){return new Ke(this.magnitude.integerValue(nr.ROUND_HALF_CEIL),this.unit)}isDimensionless(){return this.unit.isDimensionless()}print(){let t=this.magnitude.toFixed(),e=this.unit.fold((i,r)=>r===1?i.name:`${i.name}^${r}`,(i,r)=>i+"*"+r,"");return e.length===0?t:t==="1"?e:t+"*"+e}toText(){let t=this.magnitude.toString(),e=this.unit.toText();return e.length===0?t:t+(e[0]==="/"?"":"*")+e}toFixed(t){let e=this.unit.toText();return e==="1"?this.magnitude.toFixed(t):this.magnitude.toFixed(t)+(e[0]==="/"?"":" ")+e}toLocale(t,e){let i=1.1.toLocaleString(e)[1],r=this.unit.toText();return this.magnitude.toFixed(t).replace(".",i)+(r==="1"?"":" "+r)}toPrecision(t){let e=this.unit.toText();return e.length===0?this.magnitude.toPrecision(t):this.magnitude.toPrecision(t)+(e[0]==="/"?"":"*")+this.unit.toText()}},Ke.ONE=new Ke(new nr(1),new en(new Map)),Ke);function W1(n,t){if(!n.powers)throw new Error("expected powers in unit json "+n);return n.powers.map(e=>{if(!e.base)throw new Error("expected base in the powers of unit json "+n);if(!e.base.name)throw new Error("expected name in the base of the powers of unit json "+n);let i=t(e.base.prefix||"",e.base.name);if(!i)throw new Error("Cannot create unit from json. Base callback returned invalid base for "+e.base.name);return i.expt(e.power||1)}).reduce((e,i)=>e.mult(i),en.ONE)}function Nm(n,t){let e=t.map(o=>({tag:o.tag,regex:new RegExp("\\s*"+o.regex+"\\s*","y")})).concat({tag:"eof",regex:/$/}),i=[],r=0,s=Im(n,e,0);for(;s!==void 0&&s.tag!=="eof";)i.push(s),r=s.position,s=Im(n,e,s.position);if(s===void 0)throw new Error("Unknown token at "+r);return i}function Im(n,t,e){for(let i=0;i<t.length;i++){let r=t[i];r.regex.lastIndex=e;let s=r.regex.exec(n);if(s&&s.index===e)return{tag:r.tag,position:r.regex.lastIndex,data:s}}}var X1=[{tag:"scaled",regex:"([a-zA-Z]\\w*)\\s*:\\s*([a-zA-Z]\\w*)"},{tag:"identifier",regex:"([a-zA-Z]\\w*)"},{tag:"decimal",regex:"([+-]?\\d+.\\d+)"},{tag:"integer",regex:"([+-]?\\d+)"},{tag:"times",regex:"\\*"},{tag:"div",regex:"\\/"},{tag:"power",regex:"\\^"},{tag:"left",regex:"\\("},{tag:"right",regex:"\\)"}];function tc(n,t,e){let i=Um(Nm(n,X1),t,e);if(i.rest.length===0)return i.num;throw new Error(`Trash after unit at position ${i.rest[0].position}`)}function Um(n,t,e){if(n.length===0)throw new Error("Expected unit");let i=Af(n,t,e),r=i.num,s=i.rest;for(;s.length>0&&(s[0].tag==="times"||s[0].tag==="div");)switch(s[0].tag){case"times":{let o=Af(s.slice(1),t,e);r=r.mult(o.num),s=o.rest;break}case"div":{let o=Af(s.slice(1),t,e);r=r.div(o.num),s=o.rest;break}}return{num:r,rest:s}}function Af(n,t,e){if(Nm.length===0)throw new Error("Expected unit term");let i=n[0],r,s;switch(i.tag){case"left":{let o=Um(n.slice(1),t,e);if(o.rest.length===0)throw new Error("missing closing parenthesis opening at "+i.position);if(o.rest[0].tag==="right")r=o.num,s=o.rest.slice(1);else throw new Error("Missing closing parenthesis opening at "+i.position);break}case"scaled":{r=jt.fromUnit(e(i.data[1],i.data[2])),s=n.slice(1);break}case"identifier":{t(i.data[1]),r=jt.fromUnit(t(i.data[1])),s=n.slice(1);break}case"integer":{r=jt.dimless(new nr(i.data[1])),s=n.slice(1);break}case"decimal":{r=jt.dimless(new nr(i.data[1])),s=n.slice(1);break}}if(r===void 0||s===void 0)throw new Error("Expected unit term but got "+i.tag);if(s.length>0&&s[0].tag==="power")if(s[1].tag==="integer")r=r.expt(parseInt(s[1].data[1])),s=s.slice(2);else throw new Error("expected integer power");return{num:r,rest:s}}var rs,Ql=(rs=class{constructor(t,e,i){this.power=t,this.name=e,this.symbol=i}equals(t){return this.power===t.power}isEmpty(){return this.power===0}},rs.empty=new rs(0,"",""),rs),Dm=class Rf{constructor(t,e,i){this.prefix=t,this.base=e,this.symbol=i,this.name=this.prefix.isEmpty()?e:this.prefix.name+":"+e}static from(t,e){return new Rf(Ql.empty,t,e)}withPrefix(t){return new Rf(t,this.base,this.symbol)}isPrimitive(){return this.prefix.isEmpty()}toText(){return this.prefix.symbol+this.symbol}},Ys,ae=(Ys=class extends en{},Ys.ONE=new en(new Map),Ys),_a=class Pf{constructor(t,e,i){this.prefixes=new Map,this.bases=new Map,this.equations=new Map,this.unitCache=new Map;for(let r of t)this.prefixes.set(r.name,r);for(let r of e.values())this.bases.set(r.name,r);for(let[r,s]of i)this.equations.set(r,s)}static empty(){return new Pf([Ql.empty],[],[])}static fromDef(t){return Pf.empty().loadDef(t)}loadDef(t){for(let e of t.prefixes)this.prefixes.set(e.name,new Ql(e.power,e.name,e.symbol));for(let e of t.bases)this.addSIBase(Dm.from(e.name,e.symbol));for(let e of t.equations){let i=this.parseSIUnit(e.rhs),r=new jt(new nr(e.rhs.factor||1),i);this.equations.set(e.lhs,r)}return this}parseSIUnit(t){return W1(t,(e,i)=>{if(this.prefixes.get(e))return this.getScaledUnit(e,i);throw new Error("Cannot create unit from json. Invalid prefix: "+e)})}addBase(t,e,i){this.addSIBase(Dm.from(t,e),i)}addSIBase(t,e){this.bases.set(t.name,t),e!==void 0&&this.equations.set(t.name,e)}getBases(){return Array.from(this.bases.values())}getPrefixes(){return Array.from(this.prefixes.values())}getPrefix(t){let e=this.prefixes.get(t);if(!e)throw new Error("Prefix "+t+" unknown");return e}getScaledUnit(t,e){let i=this.lookupScaledUnit(t,e);if(i===void 0)throw new Error(`Base '${e}' unknown (prefix override = ${t})`);return i}lookupScaledUnit(t,e){let i=e.split(":"),r=i.length===2?i[1]:e,s=t.length>0?t+":"+r:r;return this.unitCache.get(s)||this.getUnitFromBase(t,r,s)}getUnit(t){let e=this.lookupUnit(t);if(e===void 0)throw new Error("Base '"+t+"' unknown");return e}lookupUnit(t){let e=this.unitCache.get(t);if(e)return e;{let i=t.split(":");return i.length===2?this.getUnitFromBase(i[0],i[1],t):this.getUnitFromBase("",t,t)}}getUnitFromBase(t,e,i){let r=this.prefixes.get(t),s=this.bases.get(e);if(!s)return;if(!r)throw new Error("Prefix '"+t+"' unknown in unit "+i);let o=en.fromBase(s.withPrefix(r));return this.unitCache.set(i,o),o}flatten(t){let e=jt.ONE;for(let i of t.termMap.values()){let r=i.base.prefix.power*i.power,s=new nr(1).shiftedBy(r),o=this.equations.get(i.base.base);if(o)e=e.mult(this.flattenDimNum(o.expt(i.power))).scale(s);else{let a=en.fromBase(i.base.withPrefix(Ql.empty)).expt(i.power);e=e.mult(new jt(s,a))}}return e}flattenDimNum(t){let e=this.flatten(t.unit);return new jt(t.magnitude.multipliedBy(e.magnitude),e.unit)}convertDimNum(t,e){return new jt(t.magnitude.multipliedBy(this.conversionFactor(t.unit,e)),e)}conversionFactor(t,e){var i=this.flatten(t.div(e));if(i.isDimensionless())return i.magnitude;throw new Error("cannot convert unit "+t.toText()+" to unit "+e.toText())}conversionFactorMaybe(t,e){var i=this.flatten(t.div(e));if(i.isDimensionless())return i.magnitude}genDef(){return{prefixes:Array.from(this.prefixes.values()).map(t=>({name:t.name,power:t.power,symbol:t.symbol})),bases:Array.from(this.bases.values()).map(t=>({name:t.name,symbol:t.symbol})),equations:Array.from(this.equations.entries()).map(([t,e])=>({lhs:t,rhs:{factor:e.magnitude,powers:Array.from(e.unit.termMap.values()).map(i=>({base:{name:i.base.base,prefix:i.base.prefix.name},power:i.power}))}}))}}toText(){return`Prefixes:
`+Array.from(this.prefixes.values()).filter(t=>t.power!==0).map(t=>"  "+t.name+" ("+t.symbol+") = 10^"+t.power).join(`
`)+`
Bases:
`+Array.from(this.bases.values()).map(t=>"  "+t.name+" ("+t.symbol+")").join(`
`)+`
Equations:
`+Array.from(this.equations.entries()).map(([t,e])=>"  "+t+" = "+e.toText()).join(`
`)}parseDimNum(t){return tc(t,this.getUnit.bind(this),this.getScaledUnit.bind(this))}},If={prefixes:[{name:"yocto",power:-24,symbol:"y"},{name:"zepto",power:-21,symbol:"z"},{name:"atto",power:-18,symbol:"a"},{name:"femto",power:-15,symbol:"f"},{name:"pico",power:-12,symbol:"p"},{name:"nano",power:-9,symbol:"n"},{name:"micro",power:-6,symbol:"\xC2\xB5"},{name:"milli",power:-3,symbol:"m"},{name:"centi",power:-2,symbol:"c"},{name:"deci",power:-1,symbol:"d"},{name:"kilo",power:3,symbol:"k"},{name:"mega",power:6,symbol:"M"},{name:"giga",power:9,symbol:"G"},{name:"tera",power:12,symbol:"T"},{name:"peta",power:15,symbol:"P"},{name:"exa",power:18,symbol:"E"},{name:"zetta",power:21,symbol:"Z"},{name:"yotta",power:24,symbol:"Y"}],bases:[{name:"gram",symbol:"g"},{name:"ampere",symbol:"A"},{name:"kelvin",symbol:"K"},{name:"mole",symbol:"mol"},{name:"candela",symbol:"cd"},{name:"second",symbol:"s"},{name:"metre",symbol:"m"}],equations:[]},Om=_a.fromDef(If);var zn=jl(ec());function oe(n){let t=n.nrRows,e=n.nrColumns,i=function(r){let s=Array.from({length:t});for(let o=0;o<t;o++){let a=Array.from({length:e});for(let l=0;l<e;l++){let c=r[o];a[l]=c?c[l]??0:0}s[o]=a}return s};switch(n.storage){case"full":return n;case"DOK":return i(n);case"COO":return i((0,zn.sscatter)(n));case"CCS":{let r=(0,zn.ccsFull)(n);for(let s=r.length;s<t;s++){r[s]=[];for(let o=0;o<e;o++)r[s][o]=0}for(let s=r[0].length;s<e;s++)for(let o=0;o<t;o++)r[o][s]=0;return r}}}function Ne(n){switch(n.storage){case"full":return nc(n);case"DOK":return nc(n);case"COO":return n;case"CCS":{let t=(0,zn.ccsGather)(n),e=t[0],i=t[1],r=t[2],s=[];for(let[o,a]of e.entries()){let l=s[a];l===void 0&&(l=[]),l[i[o]]=r[o]}return nc(s)}default:throw new Error("unknown number kind")}}function ss(n){let t;switch(n.storage){case"full":{t=(0,zn.ccsSparse)(n);break}case"DOK":{let e=nc(n);e[0].length===0?t=(0,zn.ccsScatter)([[0],[0],[0]]):t=(0,zn.ccsScatter)(e);break}case"COO":{n[0].length===0?t=(0,zn.ccsScatter)([[0],[0],[0]]):t=(0,zn.ccsScatter)(n);break}case"CCS":return n;default:throw new Error("unknown number kind")}return t}function nc(n){let t=[];for(let s in n)if(Object.prototype.hasOwnProperty.call(n,s)){let o=Number.parseInt(s);if(Number.isFinite(o)&&!Number.isNaN(o)){let a=n[o];for(let l in a)if(Object.prototype.hasOwnProperty.call(a,l)){let c=Number.parseInt(l);if(Number.isFinite(c)&&!Number.isNaN(c)){let h=a[c];h!==void 0&&h!==0&&t.push([o,c,h])}}}}t.sort((s,o)=>s[0]>o[0]?1:s[0]<o[0]?-1:s[1]>o[1]?1:s[1]<o[1]?-1:0);let e=[],i=[],r=[];for(let s of t)e.push(s[0]),i.push(s[1]),r.push(s[2]);return[e,i,r]}var nn=class n{constructor(t){this.indexSets=t}static empty(){return new n([])}equals(t){let e=this.indexSets.length;if(t.indexSets.length!==e)return!1;for(let i=0;i<e;i++)if(this.indexSets[i].name!==t.indexSets[i].name)return!1;return!0}toText(){return this.indexSets.map(t=>t.name).join(" % ")}kronecker(t){return new n([...this.indexSets,...t.indexSets])}slice(t,e){return new n(this.indexSets.slice(t,e))}order(){return this.indexSets.length}};var ir=class n{constructor(t,e){this.names=t;this.indexSets=e;this.kind="coordinates";this.position=this.computePosition(),this.size=this.computeSize()}static fromIndex(t,e){let i=[],r=e;for(let s=t.length-1;0<=s;s--){let o=t[s].items.length;i[s]=t[s].items[r%o],r=Math.floor(r/o)}return new n(i,t)}computeSize(){let t=1;for(let e=0;e<this.order();e++){let i=this.indexSets[e];t=t*i.items.length}return t}computePosition(){let t=0;for(let e=0;e<this.order();e++){let i=this.indexSets[e];t=t*i.items.length+i.position(this.names[e])}return t}project(t){let e=[],i=[];for(let r of t)e.push(this.names[r]),i.push(this.indexSets[r]);return new n(e,i)}toText(){let t=this.order();if(t===0)return"_";{let e=Array.from({length:t});for(let i=0;i<t;i++)e[i]=this.indexSets[i].name+"@"+this.names[i];return e.reduce(function(i,r){return i+"%"+r})}}shortText(){return this.order()===0?"_":this.names.reduce(function(e,i){return e+"%"+i})}order(){return this.indexSets.length}equals(t){let e=this.order();if(t.order()!==e)return!1;for(let i=0;i<e;i++)if(this.indexSets[i]!==t.indexSets[i]||this.names[i]!==t.names[i])return!1;return!0}shape(){return new he(ae.ONE,new nn(this.indexSets),Fe.ONE,nn.empty(),Fe.ONE)}findIndividualUnit(t){let e=this.names,i=(s,o)=>{if(s.position===o){let a=s.vector,l=e[o];return a.get(s.vector.indexSet.position(l))}else return ae.ONE},r=ae.ONE;for(let s=0;s<this.order();s++)r=r.mult(t.map(o=>i(o,s)));return r}join(t){return new n([...this.names,...t.names],[...this.indexSets,...t.indexSets])}slice(t,e){return new n(this.names.slice(t,e),this.indexSets.slice(t,e))}};var Fe=class extends en{};Fe.ONE=new en(new Map);var he=class n{constructor(t,e,i,r,s){this.multiplier=t;this.rowDimension=e;this.rowUnit=i;this.columnDimension=r;this.columnUnit=s;this.kind="matrixshape"}static scalar(t){return new n(t,nn.empty(),Fe.ONE,nn.empty(),Fe.ONE)}toText(){let t="("+this.multiplier.toText()+"|";return t+=this.rowDimension.toText()+"|",t+=this.rowUnit.toText()+"|",t+=this.columnDimension.toText()+"|",t+=this.columnUnit.toText()+"|",t+=")",t}rowOrder(){return this.rowDimension.order()}columnOrder(){return this.columnDimension.order()}equals(t){return this.multiplier.equals(t.multiplier)&&this.rowDimension.equals(t.rowDimension)&&this.columnDimension.equals(t.columnDimension)&&this.rowUnit.equals(t.rowUnit)&&this.columnUnit.equals(t.columnUnit)}isScalar(){return this.rowDimension.order()===0&&this.columnDimension.order()===0}mult(t){return t.isScalar()?this.scale(t):this.isScalar()?t.scale(this):new n(this.multiplier.mult(t.multiplier),this.rowDimension,this.rowUnit.mult(t.rowUnit),this.columnDimension,this.columnUnit.mult(t.columnUnit))}dot(t){if(!this.columnDimension.equals(t.rowDimension)&&this.columnUnit.equals(t.rowUnit))throw new Error("Shape "+this.toText()+" is not compatible for dot product with shape "+t.toText());return new n(this.multiplier.mult(t.multiplier),this.rowDimension,this.rowUnit,t.columnDimension,t.columnUnit)}scale(t){return new n(this.multiplier.mult(t.multiplier),this.rowDimension,this.rowUnit,this.columnDimension,this.columnUnit)}transpose(){return new n(this.multiplier,this.columnDimension,this.columnUnit.reciprocal(),this.rowDimension,this.rowUnit.reciprocal())}reciprocal(){return new n(this.multiplier.reciprocal(),this.rowDimension,this.rowUnit.reciprocal(),this.columnDimension,this.columnUnit.reciprocal())}kron(t){let e=this.rowOrder(),i=this.columnOrder();return new n(this.multiplier.mult(t.multiplier),this.rowDimension.kronecker(t.rowDimension),this.rowUnit.mult(t.rowUnit.map(r=>en.fromBase(r.shift(e)))),this.columnDimension.kronecker(t.columnDimension),this.columnUnit.mult(t.columnUnit.map(r=>en.fromBase(r.shift(i)))))}expt(t){return new n(this.multiplier.expt(t),this.rowDimension,this.rowUnit.expt(t),this.columnDimension,this.columnUnit.expt(t))}dim_inv(){return this.transpose().reciprocal()}per(t){return this.dot(t.dim_inv())}leftIdentity(){let t=this.row();return t.per(t)}rightIdentity(){let t=this.column();return t.per(t)}dimensionless(){return new n(ae.ONE,this.rowDimension,Fe.ONE,this.columnDimension,Fe.ONE)}row(){return new n(ae.ONE,this.rowDimension,this.rowUnit,nn.empty(),Fe.ONE)}column(){return new n(ae.ONE,this.columnDimension,this.columnUnit,nn.empty(),Fe.ONE)}nrRows(){let t=1;for(let e=0;e<this.rowOrder();e++)t*=this.rowDimension.indexSets[e].items.length;return t}nrColumns(){let t=1;for(let e=0;e<this.columnOrder();e++)t*=this.columnDimension.indexSets[e].items.length;return t}rowCoordinates(t){return ir.fromIndex(this.rowDimension.indexSets,t)}columnCoordinates(t){return ir.fromIndex(this.columnDimension.indexSets,t)}rowIndices(){let t=[];for(let e=0;e<this.nrRows();e++)t.push({names:this.rowCoordinates(e).names,unit:this.findRowUnit(e)});return t}columnIndices(){let t=[];for(let e=0;e<this.nrColumns();e++)t.push({names:this.columnCoordinates(e).names,unit:this.findColumnUnit(e)});return t}rowNames(){return this.rowIndices().map(t=>t.names.join(",")+` (${t.unit.toText()})`)}columnNames(){return this.columnIndices().map(t=>t.names.join(",")+` (${t.unit.toText()})`)}rowHeaders(){return this.rowDimension.indexSets.map(function(t){return t.name})}rowHeader(){return this.rowHeaders().reduce(function(t,e){return t+"%"+e},"")}columnHeaders(){return this.columnDimension.indexSets.map(function(t){return t.name})}columnHeader(){return this.columnHeaders().reduce(function(t,e){return t+"%"+e},"")}findRowUnit(t){return this.rowCoordinates(t).findIndividualUnit(this.rowUnit)}findColumnUnit(t){return this.columnCoordinates(t).findIndividualUnit(this.columnUnit)}unitAt(t,e){return this.multiplier.mult(this.findRowUnit(t)).div(this.findColumnUnit(e))}reorder(t,e){let i=this.rowOrder(),r=this.columnOrder();if(t===i&&e===r)return this;if(t+e!==i+r)throw new Error(`Cannot reorder matrix from (${i.toString()},${r.toString()}) to (${t.toString()},${e.toString()}). The total order must be equal.`);let s=this.rowDimension.kronecker(this.columnDimension),o=s.slice(0,t),a=s.slice(t),l=this.rowUnit.mult(this.columnUnit.reciprocal().map(u=>en.fromBase(u.shift(i)))),c=l.map(u=>u.position>=t?Fe.ONE:en.fromBase(u)),h=l.map(u=>u.position<t?Fe.ONE:en.fromBase(u)).map(u=>en.fromBase(u.shift(-t))).reciprocal();return new n(this.multiplier,o,c,a,h)}};var un={kind:"void"};var ya=jl(ec());var $s=class n{constructor(t,e,i){this.name=t;this.indexSet=e;this.elements=i}static fromMap(t,e,i){let r=[];for(let s of e.items)r.push(i.get(s)??ae.ONE);return new n(t,e,r)}toText(){return this.name}get(t){return this.elements[t]}};var q1={prefixes:[{name:"yocto",power:-24,symbol:"y"},{name:"zepto",power:-21,symbol:"z"},{name:"atto",power:-18,symbol:"a"},{name:"femto",power:-15,symbol:"f"},{name:"pico",power:-12,symbol:"p"},{name:"nano",power:-9,symbol:"n"},{name:"micro",power:-6,symbol:"\xB5"},{name:"milli",power:-3,symbol:"m"},{name:"centi",power:-2,symbol:"c"},{name:"deci",power:-1,symbol:"d"},{name:"kilo",power:3,symbol:"k"},{name:"mega",power:6,symbol:"M"},{name:"giga",power:9,symbol:"G"},{name:"tera",power:12,symbol:"T"},{name:"peta",power:15,symbol:"P"},{name:"exa",power:18,symbol:"E"},{name:"zetta",power:21,symbol:"Z"},{name:"yotta",power:24,symbol:"Y"}],bases:[],equations:[]},hn=class n{constructor(t,e=new Map,i=new Map){this.unitContext=t;this.unitVectors=e;this.indexSets=i}static si(){return new n(_a.fromDef(If),new Map,new Map)}static empty(){return new n(_a.fromDef(q1),new Map,new Map)}static fromUOMContext(t){return new n(t,new Map,new Map)}addBase(t,e,i){this.unitContext.addBase(t,e,i)}getUnit(t,e){return this.unitContext.getScaledUnit(t,e)}lookupUnit(t,e){return this.unitContext.lookupScaledUnit(t,e)}addIndexSet(t){return this.indexSets.set(t.id,t),this}findIndexSet(t){return this.indexSets.get(t)}getIndexSets(){return[...this.indexSets.values()]}addUnitVectorFromJSON(t,e,i){let r=this.findIndexSet(e);if(r){let s=new Map;for(let a of i)s.set(a.name,this.unitContext.parseSIUnit(a.unit));let o=$s.fromMap(t,r,s);return this.addUnitVector(o),o}else throw new Error("Index set "+e+" unknown when creating unit vector "+t)}addUnitVector(t){return this.unitVectors.set(t.name,t),this}findUnitVector(t){return this.unitVectors.get(t)}};globalThis.Pacioli={};var ei=hn.empty(),ic=new Map;function ba(n,t){let e=n+"_"+t;if(ic.get(e)===void 0){let i=window.Pacioli[e];i===void 0?ic.set(e,rc(e)()):ic.set(e,i)}return ic.get(e)}function os(n){let t=ei.findIndexSet(n);if(t===void 0){let e=rc(n)();return ei.addIndexSet(e),e}else return t}function Zs(n,t){let e=ei.lookupUnit(n,t);if(e===void 0){let i=t.split(":"),r=i.length===2?i[1]:t,s=rc("sbase_"+r)();return ei.addBase(r,s.symbol,s.definition),ei.getUnit(n,t)}else return e}function Fm(n){let t=ei.findUnitVector(n);if(t===void 0){let e=rc(n)();return ei.addUnitVector(e),e}else return t}function rc(n){let e=globalThis.Pacioli["compute_"+n];if(e===void 0)throw new Error(`No function found to compute Pacioli item '${n}'`);if(typeof e=="function")return e;throw new Error(`Expected a function to compute Pacioli item '${n}', but found a ${typeof e}`)}var js=class n{constructor(t,e,i,r){this.id=t;this.name=e;this.items=i;this.index=r}static fromItems(t,e,i){let r=new Map;for(let[s,o]of i.entries())r.set(o,s);return new n(t,e,i,r)}size(){return this.items.length}position(t){let e=this.index.get(t);if(e===void 0)throw new Error("Element "+t+" not found when looking for position in index set "+this.name);return e}};var sc=class n{constructor(t,e,i){this.vector=t;this.position=e;this.baseName=i;this.name=i+":"+e.toString()}getName(){return this.name}toText(){return this.name}get(t){return this.vector.get(t)}shift(t){return new n(this.vector,this.position+t,this.baseName)}};function Df(n){let t=ne([],1,1,"DOK",he.scalar(ae.ONE));return xe(t,0,0,n),t}function km(n,t){return jt.fromNumber(n,Lf(t))}function Vm(n,t,e,i,r,s){return Er(n,qm(t,e,i,r,s))}function zm(n,t,e,i,r){return va(qm(n,t,e,i,r))}function Hm(n,t,e){let i=os(t),r=new Map;for(let[s,o]of e)r.set(s,Lf(o));return $s.fromMap(n,i,r)}function Gm(n,t,e){let i=[],r=[];for(let[s,o]of e.entries())i[s]=o[0],r[s]=os(o[1]);return{kind:"coordinates",names:i,indexSets:r,size:t,position:n}}function Wm(n,t,e){return js.fromItems(n,t,e.items)}function be(n){let t=n.nrRows(),e=n.nrColumns();return ne([],t,e,"DOK",n)}function va(n){let t=n.nrRows(),e=n.nrColumns(),i=ne([],t,e,"DOK",n);for(let r=0;r<t;r++)for(let s=0;s<e;s++)xe(i,r,s,1);return i}function Er(n,t){let e=t.nrRows(),i=t.nrColumns(),r=ne([],e,i,"DOK",t);for(let s of n)xe(r,s[0],s[1],s[2]);return r}function ke(n){return Df(n)}function Xm(n){let t=document.getElementById("console");if(t){let e=document.createElement("pre");e.innerText=wn(n),t.appendChild(e)}else console.log(n);return n}function qm(n,t,e,i,r){let s=new nn(t.map(a=>os(a))),o=new nn(i.map(a=>os(a)));return new he(Lf(n),s,Bm(e),o,Bm(r))}function Lf(n){let t=ae.ONE;for(let[e,i]of n)t=t.mult(Ks(e).expt(i));return t}function Bm(n){let t=Fe.ONE;for(let[e,i,r]of n){let s=Fm(e);t=t.mult(en.fromBase(new sc(s,i,e)).expt(r))}return t}var Se=class extends Error{constructor(t){super(t),this.name="PacioliError"}};var Y1=!1,Ym=function(...n){return Hn(n)},$m=function(n,t){return n.apply(n,t.items)};function Zm(n){return n}function jm(n){return Nf([n])}function Km(){return Nf(Array.from({length:1}))}function Jm(n,t){return n[0]=t,n}function Qm(n){return n[0]}function t0(n){return Js(n)}function e0(n){throw new Se(n)}function n0(n,t){if(Y1)return n();try{return n()}catch(e){return t(e instanceof Error?e.message:String(e))}}function i0(){return oc}function r0(n){return n.value===void 0}function s0(n){if(n.value===void 0)throw new Error("Cannot get empty Maybe value");return n.value}function o0(n){return!n}function a0(n,t){return!yi(n,t)}function yi(n,t){if(n===t)return!0;if(typeof n=="string"||typeof t=="string")return n===t;if(typeof n=="boolean"||typeof t=="boolean")return n===t;if(typeof n=="function"||typeof t=="function")return n===t;if(n.kind==="coordinates"&&t.kind==="coordinates")return n.position===t.position;if(n.kind==="maybe"&&t.kind==="maybe")return n.value===void 0&&t.value===void 0||n.value!==void 0&&t.value!==void 0&&yi(n.value,t.value);if(n.kind==="matrix"&&t.kind==="matrix")return!rr(n,t,function(e,i){return e!==i},!1);if(n.kind==="custom"&&t.kind==="custom")return n.compare(t)===0;if(n.kind==="set"&&t.kind==="set"){for(let e of n.items){let i=!1;for(let r of t.items)yi(e,r)&&(i=!0);if(!i)return!1}for(let e of t.items){let i=!1;for(let r of n.items)yi(r,e)&&(i=!0);if(!i)return!1}return!0}else if(n.kind==="list"&&t.kind==="list"||n.kind==="tuple"&&t.kind==="tuple"||n.kind==="array"&&t.kind==="array"){let e=n.items,i=t.items,r=e.length;if(i.length!==r)return!1;for(let s=0;s<r;s++)if(!yi(e[s],i[s]))return!1;return!0}else return!1}var $1=he.scalar(ae.ONE),ni=2,l0=14,c0=function(){return"javascript"};function u0(){return un}function h0(n,t){return n.items.push(t),n}function ac(n,t){for(let e of n.items)if(yi(e,t))return n;return n.items.push(t),n}function f0(n){return ne(ya.default.asin(oe(n)),n.nrRows,n.nrColumns,"full",n.shape)}function d0(n){return ne(ya.default.acos(oe(n)),n.nrRows,n.nrColumns,"full",n.shape)}function p0(n){return ne(ya.default.atan(oe(n)),n.nrRows,n.nrColumns,"full",n.shape)}function m0(n,t){return ne(ya.default.atan2(oe(n),oe(t)),n.nrRows,n.nrColumns,"full",n.shape.dimensionless())}function x0(n,t){let e=be(t.shape),i=Ne(t),r=i[0],s=i[1],o=i[2];for(let[a,l]of r.entries())xe(e,l,s[a],It(n.call(n,ne([[o[a]]],1,1,"full",$1)),0,0));return e}function g0(){return ke(ni)}function _0(n){return ni=It(n,0,0),un}function b0(){return ke(l0)}function v0(n){return l0=It(n,0,0),un}function y0(n,t,e){let i=e.shape;if(i===void 0)throw new Se("No unit info available in num2string. It must be called with a unit literal (e.g. mum2string(x, 3, |metre|)");return new wi(i,n).toDecimal(It(t,0,0))}function w0(){return ke(Date.now())}function wa(n,t){return n.magnitude.isZero()&&t.zeroString!==void 0?t.zeroString:t.exponential?t.omitDecimals?n.magnitude.toExponential():n.magnitude.toExponential(t.nrDecimals):t.omitDecimals?n.magnitude.toFixed():n.magnitude.toFixed(t.nrDecimals)}var Uf={decimals:ni,raw:!1,exponential:!1,nozerorows:!1,totals:!1,ascii:!1,clipboard:!1},Tr=class{constructor(t,e={}){this.columns=t;this.options=e}isSingleScalar(){return this.columns.length===1&&this.columns[0].indexHeaders.length===0}singuleScalar(){return this.columns[0].values[0].num}stringifiedSinguleScalar(){return this.options?.raw??!1?this.singuleScalar().toFixed():this.singuleScalar().toFixed(this.options?.decimals??ni)}indexHeaders(){return this.columns.length===0?[]:this.columns[0].indexHeaders}valueHeaders(){return this.columns.map(t=>t.header)}cellOptions(t){return{zeroString:this.options.zero,omitDecimals:t.options.raw===!0||this.options.raw===!0||Uf.raw,nrDecimals:t.options.decimals??this.options.decimals??Uf.decimals,exponential:t.options.exponential===!0||this.options.exponential===!0||Uf.exponential}}rows(){if(this.columns.length===0)return[];let t=this.columns[0].index,e=[];for(let[i,r]of t.entries()){let s={index:r,values:this.columns.map(o=>{let a=o.values[i].num,l=o.options.unit;return l!==void 0&&(a=ei.unitContext.convertDimNum(a,l)),{num:a,magnitude:wa(a,this.cellOptions(o)),unit:a.unit.toText()}})};e.push(s)}return e}totals(){return this.columns.map(t=>{if(this.options.totals!==!0&&t.options.showTotal!==!0)return;let e=t.total();if(e!==void 0)return{num:e,magnitude:wa(e,this.cellOptions(t)),unit:e.unit.toText()}})}dom(){if(this.options.ascii===!0){let t=document.createElement("pre");return t.innerText=this.ascii(),t}else if(this.options.clipboard===!0){let t=document.createElement("pre");return t.innerText=this.clipboardText(),t}else return j1(this)}ascii(){return Z1(this)}clipboardText(){return K1(this)}};function Z1(n){if(n.valueHeaders().length===0)return"";if(n.isSingleScalar())return n.stringifiedSinguleScalar();let e=[],i=[],r=[];for(let c of n.indexHeaders())r.push(c),e.push(c.length),i.push(!1);let s=n.valueHeaders(),o=s.length;for(let c=0;c<o;c++)r.push(s[c],""),e.push(s[c].length,0),i.push(!0,!1);let a=[r];for(let c of n.rows()){let h=[];for(let u of c.index)h.push(u);for(let u of c.values)h.push(u.magnitude,u.unit==="1"?"":u.unit);for(let[u,f]of h.entries())e[u]=Math.max(e[u],f.length);a.push(h)}let l="";for(let c of a){let h=[];for(let[u,f]of c.entries()){let p=e[u],m=i[u]?f.padStart(p):f.padEnd(p);h.push(m)}l+=h.join(" "),l+=`
`}return l}function j1(n){if(n.isSingleScalar()){let l=document.createElement("span");return l.textContent=n.stringifiedSinguleScalar(),l}let t=document.createElement("table");t.part="table";let e=document.createElement("thead"),i=document.createElement("tbody");t.appendChild(e),t.appendChild(i);let r=document.createElement("tr");r.part="header row";for(let l of n.indexHeaders()){let c=document.createElement("th");c.className="key",c.part="header key",c.innerHTML=l,r.appendChild(c)}for(let l of n.valueHeaders()){let c=document.createElement("th");c.innerHTML=l,c.className="value",c.part="header value",c.colSpan=2,r.appendChild(c)}e.appendChild(r);for(let l of n.rows()){let c=document.createElement("tr");c.part="body row";for(let h of l.index){let u=document.createElement("td");u.className="key",u.part="body key",u.innerHTML=h,c.appendChild(u)}for(let h of l.values){let u=document.createElement("td"),f=document.createElement("td");u.className="value",u.part="body value",u.innerHTML=h.magnitude,f.className="unit",f.part="body unit",f.innerHTML=h.unit,c.appendChild(u),c.appendChild(f)}i.appendChild(c)}let s=n.indexHeaders().length;if(n.totals().some(l=>l!==void 0)&&s>0){let l=document.createElement("tr");l.part="total row";let c=document.createElement("td");c.className="total key",c.part="total title",c.innerHTML="Total",l.appendChild(c);for(let h=1;h<s;h++){let u=document.createElement("td");u.className="key",u.part="total key",u.innerHTML="",l.appendChild(u)}for(let h of n.totals()){let u=document.createElement("td");u.className="total value",u.part="total value",u.innerHTML=h?h.magnitude:"",l.appendChild(u),u=document.createElement("td"),u.className="total unit",u.part="total unit",u.appendChild(document.createTextNode(h?h.unit:"")),l.appendChild(u)}i.appendChild(l)}return t}function K1(n){if(n.valueHeaders().length===0)return"";let e=[];for(let r of n.indexHeaders())e.push(r);for(let r of n.valueHeaders())e.push(r);let i="";i+=e.join("	");for(let r of n.rows()){i+=`
`;let s=[];for(let o of r.index)s.push(o);for(let o of r.values)s.push(o.num.magnitude.toFixed());i+=s.join("	")}return i}var Mi=class{constructor(t,e,i,r,s={}){this.indexHeaders=t;this.index=e;this.header=i;this.values=r;this.options=s}total(){return J1(this.values.map(t=>t.num))}static fromVector(t,e,i={}){return Q1(t,e,i)}static fromList(t,e,i={}){return tw(t,e,i)}};function J1(n){let t;for(let e of n){let i=e;if(t===void 0)t=i;else if(t.unit.equals(i.unit))t=t.sum(i);else return}return t}function Q1(n,t,e={}){let i=[...n.rowIndexSets().map(c=>c.name),...n.columnIndexSets().map(c=>c.name)],r=[],s=[],o=n.shape,a=o.nrRows(),l=o.nrColumns();if(a===0||l===0)throw new Error("No rows and columns?");{let c=oe(n.numbers);for(let h=0;h<a;h++)for(let u=0;u<l;u++){let f=[...o.rowCoordinates(h).names,...o.columnCoordinates(u).names];r.push(f);let p=c[h][u],m=jt.fromNumber(p,o.unitAt(h,u));s.push({num:m,isZero:p===0})}}return new Mi(i,r,t,s,e)}function tw(n,t,e={}){let i=["n"],r=[],s=[],o=n.length;if(o===0)throw new Error("No rows and columns?");for(let a=0;a<o;a++){r.push([a.toString()]);let c=n.get(a).number(),h=jt.fromNumber(c,ae.ONE);s.push({num:h,isZero:c===0})}return new Mi(i,r,t,s,e)}function M0(n,t,e){return ne([[It(n,t,e)]],1,1,"full",he.scalar(ae.ONE))}function S0(n,t,e){return ne([[It(n,t,e)]],1,1,"full",he.scalar(n.shape.multiplier))}function xe(n,t,e,i){switch(n.storage){case"full":{n[t][e]=i;break}case"DOK":{n[t]===void 0&&(n[t]=Array.from({length:n.nrColumns})),n[t][e]=i;break}case"COO":{let r=n[0],s=n[1],o=n[2],a=r.length,l=a;for(;0<l&&(t<r[l-1]||t===r[l-1]&&e<=s[l-1]);)l--;if(l<a&&e!==s[l])for(let c=a;l<c;c--)r[c]=r[c-1],s[c]=s[c-1],o[c]=o[c-1];r[l]=t,s[l]=e,o[l]=i;break}case"CCS":throw new Error("Set not implemented for CCS storage")}}function It(n,t,e){switch(n.storage){case"full":return n[t][e];case"DOK":{let i=n[t];return i?i[e]??0:0}case"COO":{let i=n[0],r=n[1],s=n[2];for(let[o,a]of i.entries()){if(t<a)return 0;if(t===a){if(e<r[o])return 0;if(e===r[o])return s[o]}}return 0}case"CCS":{let i=n[0],r=n[1],s=n[2],o=i.length-1;if(e<o){let a=i[e],l=i[e+1];for(let c=a;c!==l;c++)if(r[c]===t)return s[c];return 0}else return 0}default:throw new Error("unexpect number storage")}}function fn(n,t,e){let i=Ne(n);return ne([i[0],i[1],i[2].map(r=>t(r))],n.nrRows,n.nrColumns,"COO",e)}function Ui(n,t,e,i){let r=0,s=0,o=Ne(n),a=Ne(t),l=o[0],c=o[1],h=o[2],u=a[0],f=a[1],p=a[2],m=l.length,b=u.length,v=[],g=[],y=[],P=function(S,D,w,F){let d=e(w,F);typeof d=="number"&&d!==0&&(v.push(S),g.push(D),y.push(d))};for(;r<m&&s<b;){let S=l[r],D=u[s],w=c[r],F=f[s];S>D?(P(D,F,0,p[s]),s++):S<D||w<F?(P(S,w,h[r],0),r++):w>F?(P(D,F,0,p[s]),s++):(P(S,F,h[r],p[s]),r++,s++)}for(;r<m;){let S=l[r],D=c[r];P(S,D,h[r],0),r++}for(;s<b;){let S=u[s],D=f[s];P(S,D,0,p[s]),s++}return ne([v,g,y],n.nrRows,n.nrColumns,"COO",i)}function rr(n,t,e,i){let r=0,s=0,o=Ne(n),a=Ne(t),l=o[0],c=o[1],h=o[2],u=a[0],f=a[1],p=a[2],m=l.length,b=u.length,v=0;for(;r<m&&s<b;){let g=l[r],y=u[s],P=c[r],S=f[s];if(g>y){if(e(0,p[s]))return!0;s++}else if(g<y){if(e(h[r],0))return!0;r++}else if(P<S){if(e(h[r],0))return!0;r++}else if(P>S){if(e(0,p[s]))return!0;s++}else{if(e(h[r],p[s]))return!0;r++,s++}v++}for(;r<m;){if(e(h[r],0))return!0;r++,v++}for(;s<b;){if(e(0,p[s]))return!0;s++,v++}return v===n.nrRows*n.nrColumns?!1:i}function E0(n,t="Value"){let e=[...n.nrRows===1?[]:["row"],...n.nrColumns===1?[]:["column"]],i=[],r=[],s=n.nrRows,o=n.nrColumns;if(s===0||o===0)throw new Error("No rows and columns?");{let c=oe(n);for(let h=0;h<s;h++)for(let u=0;u<o;u++){i.push([h.toString(),u.toString()]);let f=c[h][u],p=jt.fromNumber(f,ae.ONE);r.push({num:p,isZero:f===0})}}let a=new Mi(e,i,t,r),l={decimals:ni,raw:!1,nozerorows:!1,totals:!0};return new Tr([a],l)}function Js(n){return{kind:"maybe",value:n}}var oc=Js();function ne(n,t,e,i,r){let s=n;return s.nrRows=t,s.nrColumns=e,s.storage=i,s.kind="matrix",s.shape=r,s}function Re(n){return{kind:"list",items:n}}function Qs(n){let t={kind:"set",items:[]};for(let e of n)t=ac(t,e);return t}function Hn(n){return{kind:"tuple",items:n}}function cc(n){return{kind:"array",items:n}}function Nf(n){throw new Error("refs are obsolete")}function T0(n){switch(typeof n){case"string":return"string";case"boolean":return"boole";case"function":return"function";default:return n.kind}}function wn(n){if(typeof n=="string")return n;if(typeof n=="function")return"|closure|";if(typeof n=="boolean")return n?"true":"false";switch(n.kind){case"matrix":return E0(n).ascii();case"list":return`[${n.items.map(t=>wn(t)).join(", ")}]`;case"set":return`{${n.items.map(t=>wn(t)).join(", ")}}`;case"tuple":return`(${n.items.map(t=>wn(t)).join(", ")})`;case"array":return`{${n.items.map(t=>wn(t)).join(", ")}}`;case"ref":return`<${n.map(t=>wn(t)).join(", ")}>`;case"coordinates":return`${n.size.toString()}@${n.position.toString()}`;case"map":{let t=[];for(let e of n.keyMap.keys()){let i=n.keyMap.get(e),r=n.valueMap.get(e);i!==void 0&&r!==void 0&&t.push(`${wn(i)}->${wn(r)}`)}return`<${t.join(", ")}>`}case"void":return"Void";case"maybe":return n.value===void 0?"Nothing":`just<${wn(n.value)}>`;case"custom":return n.stringify()}}var lc=class{constructor(){this.kind="map";this.valueMap=new Map;this.keyMap=new Map}store(t,e){let i=wn(t);return this.valueMap.set(i,e),this.keyMap.set(i,t),un}lookup(t){return Js(this.valueMap.get(wn(t)))}keys(){let t=[];for(let e of this.keyMap.values())t.push(e);return Re(t)}};var wi=class n{constructor(t,e){this.numbers=e;this.kind="matrix"}get shape(){return this.numbers.shape}filter(t){return new n(this.shape,nw(this.numbers,t))}getDimNum(t,e){return jt.fromNumber(this.getNum(t,e),this.getUnit(t,e))}getNum(t,e){return It(this.numbers,t,e)}getUnit(t,e){return this.shape.unitAt(t,e)}convertUnit(t,e){let i=he.scalar(t);return new n(this.shape.dimensionless().scale(i),iw(this.numbers,this.shape,t,e,this.shape.dimensionless().scale(i)))}rowIndexSets(){return this.shape.rowDimension.indexSets}columnIndexSets(){return this.shape.columnDimension.indexSets}keyValueList(t=!1){return ew(this,t)}number(){return It(this.numbers,0,0)}toDecimal(t,e){return this.tableBuilder("Value",{decimals:t,zero:e}).ascii()}tableBuilder(t,e={}){return new Tr([Mi.fromVector(this,t)],e)}reorder(t,e){return rw(this,t,e)}};function ew(n,t=!1){let e=[];if(t){let i=oe(n.numbers);for(let r=0;r<n.shape.nrRows();r++)for(let s=0;s<n.shape.nrColumns();s++)e.push({row:n.shape.rowCoordinates(r).names,column:n.shape.columnCoordinates(s).names,value:jt.fromNumber(i[r][s],n.shape.unitAt(r,s))})}else{let i=Ne(n.numbers),r=i[0],s=i[1],o=i[2];for(let[a,l]of r.entries())o[a]!==0&&e.push({row:n.shape.rowCoordinates(l).names,column:n.shape.columnCoordinates(s[a]).names,value:jt.fromNumber(o[a],n.shape.unitAt(l,s[a]))})}return{values:e,rows:n.shape.rowHeaders(),columns:n.shape.columnHeaders()}}function nw(n,t){let e=n.nrRows,i=n.nrColumns,r=Ne(n),s=r[0],o=r[1],a=r[2],l=[],c=[],h=[];for(let[u,f]of s.entries()){let p=n.shape.rowCoordinates(f),m=n.shape.columnCoordinates(f);t(a[u],p,m)&&(l.push(f),c.push(o[u]),h.push(a[u]))}return ne([l,c,h],e,i,"COO",n.shape)}function iw(n,t,e,i,r){let s=n.nrRows,o=n.nrColumns,a=Ne(n),l=a[0],c=a[1],h=a[2],u=[];for(let[f,p]of l.entries()){let m=i.conversionFactor(t.unitAt(p,c[f]),e);u.push(h[f]*m.toNumber())}return ne([l,c,u],s,o,"COO",r)}function rw(n,t,e){let i=n.numbers,r=n.shape,s=r.rowOrder(),o=r.columnOrder();if(t===s&&e===o)return n;let a=Ne(i),l=a[0],c=a[1],h=a[2],u=[],f=[],p=[];for(let[v,g]of l.entries()){let y=r.rowCoordinates(g),P=r.columnCoordinates(c[v]),S=y.join(P),D=S.slice(0,t),w=S.slice(t);u.push(D.position),f.push(w.position),p.push(h[v])}let m=r.reorder(t,e),b=ne([u,f,p],m.nrRows(),m.nrColumns(),"COO",n.shape);return new wi(m,b)}var Ar=class{constructor(t){this.value=t;this.kind="boole"}},A0=new Ar(!0),C0=new Ar(!1);var Cr=class{constructor(t){this.value=t;this.kind="string"}};var uc=class{constructor(t){this.value=t;this.kind="maybe"}};var Oi=class{[Symbol.iterator](){return this.items[Symbol.iterator]()}get length(){return this.items.length}get(t){return this.items[t]}map(t){return this.items.map((e,i)=>t(e,i))}};var Fi=class extends Oi{constructor(e){super();this.items=e;this.kind="tuple"}};var Rr=class extends Oi{constructor(e){super();this.items=e;this.kind="list"}};var hc=class extends Oi{constructor(e){super();this.items=e;this.kind="set"}};var fc=class extends Oi{constructor(e){super();this.items=e;this.kind="array"}};function Bi(n,t){switch(n.kind){case"matrix":return n.tableBuilder("Value",t).dom();case"string":return document.createTextNode(n.value);case"coordinates":return document.createTextNode(n.shortText());case"list":return dc("ol",n.items,t);case"set":return dc("ol",n.items,t);case"tuple":return dc("ul",n.items,t);case"array":return dc("ul",n.items,t);case"maybe":return n.value===void 0?document.createTextNode("Nothing"):Bi(n.value,t);case"map":return n.dom();case"boole":return document.createTextNode(n.value?"true":"false");case"ref":return Bi(n.element);case"function":return document.createTextNode("|closure|");case"void":return document.createTextNode("|void|");case"custom":return document.createTextNode("TODO: dom for CustomPacioliValue")}}function dc(n,t,e){let i=document.createElement(n);for(let r of t){let s=document.createElement("li");s.appendChild(Bi(r,e)),i.appendChild(s)}return i}function pc(n,t){let e=n.map(i=>{let r={decimals:i.decimals,unit:i.unit,raw:i.raw,exponential:i.exponential,showTotal:i.showTotal,total:i.total};return i.value.kind==="matrix"?Mi.fromVector(i.value,i.header,r):Mi.fromList(i.value,i.header,r)});return new Tr(e,t).dom()}var mc=class{constructor(t){this.rawMap=t;this.kind="map"}dom(){return sw(this)}};function sw(n){let t=n.rawMap.keyMap,e=n.rawMap.valueMap,i=document.createElement("ul");for(let r of t.keys()){let s=t.get(r),o=e.get(r);if(s!==void 0&&o!==void 0){let a=document.createElement("li");a.appendChild(Bi(Gn(s))),a.appendChild(document.createTextNode("\u2192")),a.appendChild(Bi(Gn(o))),i.appendChild(a)}}return i}function Gn(n){if(typeof n=="string")return new Cr(n);if(typeof n=="function")return new Pr(n);if(typeof n=="boolean")return new Ar(n);if(n===void 0)return un;switch(n.kind){case"tuple":return new Fi(n.items.map(t=>Gn(t)));case"list":return new Rr(n.items.map(t=>Gn(t)));case"set":return new hc(n.items.map(t=>Gn(t)));case"array":return new fc(n.items.map(t=>Gn(t)));case"void":return un;case"maybe":{let t=n.value;return new uc(t===void 0?void 0:Gn(t))}case"map":return new mc(n);case"matrix":return new wi(n.shape,n);case"coordinates":return new ir(n.names,n.indexSets);case"custom":return n;case"ref":throw new Error("ref is deprecated!?")}}function as(n){switch(n.kind){case"matrix":return n.numbers;case"tuple":return Hn(n.items.map(t=>as(t)));case"list":return Re(n.items.map(t=>as(t)));case"set":return Qs(n.items.map(t=>as(t)));case"array":return cc(n.items.map(t=>as(t)));case"string":return n.value;case"boole":return n.value;case"function":return n.fun;case"maybe":return n.value===void 0?oc:Js(as(n.value));case"map":return n.rawMap;case"void":return un;case"ref":throw new Error("ref is deprecated?!");case"coordinates":return{kind:"coordinates",names:n.names,indexSets:n.indexSets,size:n.size,position:n.position};case"custom":return n}}var Pr=class{constructor(t){this.fun=t;this.kind="function"}apply(t){let e=t.map(i=>as(i));return Gn(this.fun(...e))}call(...t){return this.apply(new Fi(t))}};function xc(n,t){return Gn(ba(n,t))}function R0(n,t){let e=Gn(ba(n,t));if(e instanceof Pr)return e;throw new Error(`Expected a PacioliFunction when creating fun ${n}_${t} but got a '${e.kind}'`)}function P0(n,t){return n.convertUnit(t,ei.unitContext)}function to(n,t){return ei.unitContext.conversionFactor(n,t)}function Ks(n){let t=n.split(":"),e=t.length===2?t[0]:"",i=t.length===2?t[1]:n;return Zs(e,i)}function ls(n,t=ae.ONE){let e=he.scalar(t),i=Er([[0,0,typeof n=="string"?Number.parseFloat(n):n]],e);return new wi(e,i)}function ye(n){return tc(n,t=>Zs("",t),(t,e)=>Zs(t,e)).unit}function gc(n){return tc(n,t=>Zs("",t),(t,e)=>Zs(t,e))}function I0(n){return new Fi(n)}function D0(n){if(n.length===0)throw new Error("Cannot make empty list (yet)");return new Rr(n)}function _c(n){return new Cr(n)}var zr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rx=0,md=1,sx=2;var xd=1,ox=2,Hi=3,fr=0,En=1,Dn=2,Gi=0,ms=1,gd=2,_d=3,bd=4,ax=5,Fr=100,lx=101,cx=102,ux=103,hx=104,fx=200,dx=201,px=202,mx=203,Wc=204,Xc=205,xx=206,gx=207,_x=208,bx=209,vx=210,yx=211,wx=212,Mx=213,Sx=214,gu=0,_u=1,bu=2,xs=3,vu=4,yu=5,wu=6,Mu=7,el=0,Ex=1,Tx=2,pr=0,Ax=1,Cx=2,Rx=3,Px=4,Ix=5,Dx=6,Lx=7;var vd=300,Ss=301,Es=302,Su=303,Eu=304,nl=306,qc=1e3,Yn=1001,Yc=1002,In=1003,Nx=1004;var il=1005;var $n=1006,Tu=1007;var Gr=1008;var Ri=1009,yd=1010,wd=1011,To=1012,Au=1013,Wr=1014,Wi=1015,Ts=1016,Cu=1017,Ru=1018,Ao=1020,Md=35902,Sd=35899,Ed=1021,Td=1022,li=1023,go=1026,Co=1027,Ad=1028,Pu=1029,Iu=1030,Du=1031;var Lu=1033,rl=33776,sl=33777,ol=33778,al=33779,Nu=35840,Uu=35841,Ou=35842,Fu=35843,Bu=36196,ku=37492,Vu=37496,zu=37808,Hu=37809,Gu=37810,Wu=37811,Xu=37812,qu=37813,Yu=37814,$u=37815,Zu=37816,ju=37817,Ku=37818,Ju=37819,Qu=37820,th=37821,eh=36492,nh=36494,ih=36495,rh=36283,sh=36284,oh=36285,ah=36286;var Ra=2300,$c=2301,Gc=2302,ad=2400,ld=2401,cd=2402;var Ux=3200,Ox=3201;var ll=0,Fx=1,mr="",qn="srgb",gs="srgb-linear",Pa="linear",fe="srgb";var ds=7680;var ud=519,Bx=512,kx=513,Vx=514,Cd=515,zx=516,Hx=517,Gx=518,Wx=519,hd=35044;var Rd="300 es",Ai=2e3,Ia=2001;function Pd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xx(){let n=Da("canvas");return n.style.display="block",n}var L0={},_o=null;function Id(...n){let t="THREE."+n.shift();_o?_o("log",t,...n):console.log(t,...n)}function Wt(...n){let t="THREE."+n.shift();_o?_o("warn",t,...n):console.warn(t,...n)}function re(...n){let t="THREE."+n.shift();_o?_o("error",t,...n):console.error(t,...n)}function bo(...n){let t=n.join(" ");t in L0||(L0[t]=!0,Wt(...n))}function qx(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],N0=1234567,mo=Math.PI/180,_s=180/Math.PI;function Ro(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function Dd(n,t){return(n%t+t)%t}function ow(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function aw(n,t,e){return n!==t?(e-n)/(t-n):0}function Ca(n,t,e){return(1-e)*n+e*t}function lw(n,t,e,i){return Ca(n,t,1-Math.exp(-e*i))}function cw(n,t=1){return t-Math.abs(Dd(n,t*2)-t)}function uw(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function hw(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function fw(n,t){return n+Math.floor(Math.random()*(t-n+1))}function dw(n,t){return n+Math.random()*(t-n)}function pw(n){return n*(.5-Math.random())}function mw(n){n!==void 0&&(N0=n);let t=N0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xw(n){return n*mo}function gw(n){return n*_s}function _w(n){return(n&n-1)===0&&n!==0}function bw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yw(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),p=s((i-t)/2),m=o((i-t)/2);switch(r){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*h,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function po(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ld={DEG2RAD:mo,RAD2DEG:_s,generateUUID:Ro,clamp:ie,euclideanModulo:Dd,mapLinear:ow,inverseLerp:aw,lerp:Ca,damp:lw,pingpong:cw,smoothstep:uw,smootherstep:hw,randInt:fw,randFloat:dw,randFloatSpread:pw,seededRandom:mw,degToRad:xw,radToDeg:gw,isPowerOfTwo:_w,ceilPowerOfTwo:bw,floorPowerOfTwo:vw,setQuaternionFromProperEuler:yw,normalize:Mn,denormalize:po},Yt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},si=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],b=s[o+3];if(a<=0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a>=1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=b;return}if(u!==b||l!==f||c!==p||h!==m){let v=l*f+c*p+h*m+u*b;v<0&&(f=-f,p=-p,m=-m,b=-b,v=-v);let g=1-a;if(v<.9995){let y=Math.acos(v),P=Math.sin(y);g=Math.sin(g*y)/P,a=Math.sin(a*y)/P,l=l*g+f*a,c=c*g+p*a,h=h*g+m*a,u=u*g+b*a}else{l=l*g+f*a,c=c*g+p*a,h=h*g+m*a,u=u*g+b*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*p-c*f,t[e+1]=l*m+h*f+c*u-a*p,t[e+2]=c*m+h*p+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let i=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(U0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(U0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Of.copy(this).projectOnVector(t),this.sub(Of)}reflect(t){return this.sub(Of.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Of=new J,U0=new si,Kt=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],m=i[8],b=r[0],v=r[3],g=r[6],y=r[1],P=r[4],S=r[7],D=r[2],w=r[5],F=r[8];return s[0]=o*b+a*y+l*D,s[3]=o*v+a*P+l*w,s[6]=o*g+a*S+l*F,s[1]=c*b+h*y+u*D,s[4]=c*v+h*P+u*w,s[7]=c*g+h*S+u*F,s[2]=f*b+p*y+m*D,s[5]=f*v+p*P+m*w,s[8]=f*g+p*S+m*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,p=c*s-o*l,m=e*u+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return t[0]=u*b,t[1]=(r*c-h*i)*b,t[2]=(a*i-r*o)*b,t[3]=f*b,t[4]=(h*e-r*l)*b,t[5]=(r*s-a*e)*b,t[6]=p*b,t[7]=(i*l-c*e)*b,t[8]=(o*e-i*s)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ff.makeScale(t,e)),this}rotate(t){return this.premultiply(Ff.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ff.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ff=new Kt,O0=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F0=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ww(){let n={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===fe&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(r.r=xo(r.r),r.g=xo(r.g),r.b=xo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mr?Pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return bo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return bo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gs]:{primaries:t,whitePoint:i,transfer:Pa,toXYZ:O0,fromXYZ:F0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:O0,fromXYZ:F0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),n}var le=ww();function hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eo,Zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{eo===void 0&&(eo=Da("canvas")),eo.width=t.width,eo.height=t.height;let r=eo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=eo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hr(e[i]/255)*255):e[i]=hr(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mw=0,vo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mw++}),this.uuid=Ro(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Bf(r[o].image)):s.push(Bf(r[o]))}else s=Bf(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Bf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Sw=0,kf=new J,Sn=class n extends ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yn,r=Yn,s=$n,o=Gr,a=li,l=Ri,c=n.DEFAULT_ANISOTROPY,h=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sw++}),this.uuid=Ro(),this.name="",this.source=new vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kf).x}get height(){return this.source.getSize(kf).y}get depth(){return this.source.getSize(kf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qc:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qc:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=vd;Sn.DEFAULT_ANISOTROPY=1;var Pe=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],b=l[2],v=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,S=(p+1)/2,D=(g+1)/2,w=(h+f)/4,F=(u+b)/4,d=(m+v)/4;return P>S&&P>D?P<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(P),r=w/i,s=F/i):S>D?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=d/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=F/s,r=d/s),this.set(i,r,s,e),this}let y=Math.sqrt((v-m)*(v-m)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(v-m)/y,this.y=(u-b)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new Sn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new vo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class extends jc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},La=class extends Sn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends Sn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bc.copy(i.boundingBox)),bc.applyMatrix4(t.matrixWorld),this.union(bc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),vc.subVectors(this.max,Ma),no.subVectors(t.a,Ma),io.subVectors(t.b,Ma),ro.subVectors(t.c,Ma),Ir.subVectors(io,no),Dr.subVectors(ro,io),cs.subVectors(no,ro);let e=[0,-Ir.z,Ir.y,0,-Dr.z,Dr.y,0,-cs.z,cs.y,Ir.z,0,-Ir.x,Dr.z,0,-Dr.x,cs.z,0,-cs.x,-Ir.y,Ir.x,0,-Dr.y,Dr.x,0,-cs.y,cs.x,0];return!Vf(e,no,io,ro,vc)||(e=[1,0,0,0,1,0,0,0,1],!Vf(e,no,io,ro,vc))?!1:(yc.crossVectors(Ir,Dr),e=[yc.x,yc.y,yc.z],Vf(e,no,io,ro,vc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},sr=[new J,new J,new J,new J,new J,new J,new J,new J],Si=new J,bc=new Br,no=new J,io=new J,ro=new J,Ir=new J,Dr=new J,cs=new J,Ma=new J,vc=new J,yc=new J,us=new J;function Vf(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){us.fromArray(n,s);let a=r.x*Math.abs(us.x)+r.y*Math.abs(us.y)+r.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=i.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ew=new Br,Sa=new J,zf=new J,bs=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ew.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Sa,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(zf)),this.expandByPoint(Sa.copy(t.center).sub(zf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},or=new J,Hf=new J,wc=new J,Lr=new J,Gf=new J,Mc=new J,Wf=new J,vs=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,or)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=or.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(or.copy(this.origin).addScaledVector(this.direction,e),or.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Hf.copy(t).add(e).multiplyScalar(.5),wc.copy(e).sub(t).normalize(),Lr.copy(this.origin).sub(Hf);let s=t.distanceTo(e)*.5,o=-this.direction.dot(wc),a=Lr.dot(this.direction),l=-Lr.dot(wc),c=Lr.lengthSq(),h=Math.abs(1-o*o),u,f,p,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){let b=1/h;u*=b,f*=b,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Hf).addScaledVector(wc,f),p}intersectSphere(t,e){or.subVectors(t.center,this.origin);let i=or.dot(this.direction),r=or.dot(or)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,or)!==null}intersectTriangle(t,e,i,r,s){Gf.subVectors(e,t),Mc.subVectors(i,t),Wf.crossVectors(Gf,Mc);let o=this.direction.dot(Wf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Lr.subVectors(this.origin,t);let l=a*this.direction.dot(Mc.crossVectors(Lr,Mc));if(l<0)return null;let c=a*this.direction.dot(Gf.cross(Lr));if(c<0||l+c>o)return null;let h=-a*Lr.dot(Wf);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(t,e,i,r,s,o,a,l,c,h,u,f,p,m,b,v){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,f,p,m,b,v)}set(t,e,i,r,s,o,a,l,c,h,u,f,p,m,b,v){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=m,g[11]=b,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/so.setFromMatrixColumn(t,0).length(),s=1/so.setFromMatrixColumn(t,1).length(),o=1/so.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,p=o*u,m=a*h,b=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=f-b*c,e[9]=-a*l,e[2]=b-f*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,m=c*h,b=c*u;e[0]=f+b*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=b+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,m=c*h,b=c*u;e[0]=f-b*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=b-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,m=a*h,b=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+b,e[1]=l*u,e[5]=b*c+f,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,m=a*l,b=a*c;e[0]=l*h,e[4]=b-f*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-b*u}else if(t.order==="XZY"){let f=o*l,p=o*c,m=a*l,b=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+b,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=b*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tw,t,Aw)}lookAt(t,e,i){let r=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Nr.crossVectors(i,Wn),Nr.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Nr.crossVectors(i,Wn)),Nr.normalize(),Sc.crossVectors(Wn,Nr),r[0]=Nr.x,r[4]=Sc.x,r[8]=Wn.x,r[1]=Nr.y,r[5]=Sc.y,r[9]=Wn.y,r[2]=Nr.z,r[6]=Sc.z,r[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],m=i[2],b=i[6],v=i[10],g=i[14],y=i[3],P=i[7],S=i[11],D=i[15],w=r[0],F=r[4],d=r[8],x=r[12],_=r[1],M=r[5],E=r[9],R=r[13],L=r[2],I=r[6],N=r[10],O=r[14],U=r[3],z=r[7],X=r[11],$=r[15];return s[0]=o*w+a*_+l*L+c*U,s[4]=o*F+a*M+l*I+c*z,s[8]=o*d+a*E+l*N+c*X,s[12]=o*x+a*R+l*O+c*$,s[1]=h*w+u*_+f*L+p*U,s[5]=h*F+u*M+f*I+p*z,s[9]=h*d+u*E+f*N+p*X,s[13]=h*x+u*R+f*O+p*$,s[2]=m*w+b*_+v*L+g*U,s[6]=m*F+b*M+v*I+g*z,s[10]=m*d+b*E+v*N+g*X,s[14]=m*x+b*R+v*O+g*$,s[3]=y*w+P*_+S*L+D*U,s[7]=y*F+P*M+S*I+D*z,s[11]=y*d+P*E+S*N+D*X,s[15]=y*x+P*R+S*O+D*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],b=t[7],v=t[11],g=t[15];return m*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*p-i*l*p)+b*(+e*l*p-e*c*f+s*o*f-r*o*p+r*c*h-s*l*h)+v*(+e*c*u-e*a*p-s*o*u+i*o*p+s*a*h-i*c*h)+g*(-r*a*h-e*l*u+e*a*f+r*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],b=t[13],v=t[14],g=t[15],y=u*v*c-b*f*c+b*l*p-a*v*p-u*l*g+a*f*g,P=m*f*c-h*v*c-m*l*p+o*v*p+h*l*g-o*f*g,S=h*b*c-m*u*c+m*a*p-o*b*p-h*a*g+o*u*g,D=m*u*l-h*b*l-m*a*f+o*b*f+h*a*v-o*u*v,w=e*y+i*P+r*S+s*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/w;return t[0]=y*F,t[1]=(b*f*s-u*v*s-b*r*p+i*v*p+u*r*g-i*f*g)*F,t[2]=(a*v*s-b*l*s+b*r*c-i*v*c-a*r*g+i*l*g)*F,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*p-i*l*p)*F,t[4]=P*F,t[5]=(h*v*s-m*f*s+m*r*p-e*v*p-h*r*g+e*f*g)*F,t[6]=(m*l*s-o*v*s-m*r*c+e*v*c+o*r*g-e*l*g)*F,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*p+e*l*p)*F,t[8]=S*F,t[9]=(m*u*s-h*b*s-m*i*p+e*b*p+h*i*g-e*u*g)*F,t[10]=(o*b*s-m*a*s+m*i*c-e*b*c-o*i*g+e*a*g)*F,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*p-e*a*p)*F,t[12]=D*F,t[13]=(h*b*r-m*u*r+m*i*f-e*b*f-h*i*v+e*u*v)*F,t[14]=(m*a*r-o*b*r-m*i*l+e*b*l+o*i*v-e*a*v)*F,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*f+e*a*f)*F,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,p=s*h,m=s*u,b=o*h,v=o*u,g=a*u,y=l*c,P=l*h,S=l*u,D=i.x,w=i.y,F=i.z;return r[0]=(1-(b+g))*D,r[1]=(p+S)*D,r[2]=(m-P)*D,r[3]=0,r[4]=(p-S)*w,r[5]=(1-(f+g))*w,r[6]=(v+y)*w,r[7]=0,r[8]=(m+P)*F,r[9]=(v-y)*F,r[10]=(1-(f+b))*F,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=so.set(r[0],r[1],r[2]).length(),o=so.set(r[4],r[5],r[6]).length(),a=so.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ei.copy(this);let c=1/s,h=1/o,u=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Ai,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),p=(i+r)/(i-r),m,b;if(l)m=s/(o-s),b=o*s/(o-s);else if(a===Ai)m=-(o+s)/(o-s),b=-2*o*s/(o-s);else if(a===Ia)m=-o/(o-s),b=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Ai,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),p=-(i+r)/(i-r),m,b;if(l)m=1/(o-s),b=o/(o-s);else if(a===Ai)m=-2/(o-s),b=-(o+s)/(o-s);else if(a===Ia)m=-1/(o-s),b=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},so=new J,Ei=new Ue,Tw=new J(0,0,0),Aw=new J(1,1,1),Nr=new J,Sc=new J,Wn=new J,B0=new Ue,k0=new si,oi=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return B0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(B0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return k0.setFromEuler(this),this.setFromQuaternion(k0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cw=0,V0=new J,oo=new si,ar=new Ue,Ec=new J,Ea=new J,Rw=new J,Pw=new si,z0=new J(1,0,0),H0=new J(0,1,0),G0=new J(0,0,1),W0={type:"added"},Iw={type:"removed"},ao={type:"childadded",child:null},Xf={type:"childremoved",child:null},Xe=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cw++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new J,e=new oi,i=new si,r=new J(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Kt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(z0,t)}rotateY(t){return this.rotateOnAxis(H0,t)}rotateZ(t){return this.rotateOnAxis(G0,t)}translateOnAxis(t,e){return V0.copy(t).applyQuaternion(this.quaternion),this.position.add(V0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(z0,t)}translateY(t){return this.translateOnAxis(H0,t)}translateZ(t){return this.translateOnAxis(G0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ec.copy(t):Ec.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(Ea,Ec,this.up):ar.lookAt(Ec,Ea,this.up),this.quaternion.setFromRotationMatrix(ar),r&&(ar.extractRotation(r.matrixWorld),oo.setFromRotationMatrix(ar),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(W0),ao.child=t,this.dispatchEvent(ao),ao.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Iw),Xf.child=t,this.dispatchEvent(Xf),Xf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ar.multiply(t.parent.matrixWorld)),t.applyMatrix4(ar),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(W0),ao.child=t,this.dispatchEvent(ao),ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,Rw),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,Pw,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Xe.DEFAULT_UP=new J(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new J,lr=new J,qf=new J,cr=new J,lo=new J,co=new J,X0=new J,Yf=new J,$f=new J,Zf=new J,jf=new Pe,Kf=new Pe,Jf=new Pe,ur=class n{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Ti.subVectors(t,e),r.cross(Ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Ti.subVectors(r,e),lr.subVectors(i,e),qf.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(lr),l=Ti.dot(qf),c=lr.dot(lr),h=lr.dot(qf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(o,cr.y),l.addScaledVector(a,cr.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return jf.setScalar(0),Kf.setScalar(0),Jf.setScalar(0),jf.fromBufferAttribute(t,e),Kf.fromBufferAttribute(t,i),Jf.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(jf,s.x),o.addScaledVector(Kf,s.y),o.addScaledVector(Jf,s.z),o}static isFrontFacing(t,e,i,r){return Ti.subVectors(i,e),lr.subVectors(t,e),Ti.cross(lr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Ti.cross(lr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;lo.subVectors(r,i),co.subVectors(s,i),Yf.subVectors(t,i);let l=lo.dot(Yf),c=co.dot(Yf);if(l<=0&&c<=0)return e.copy(i);$f.subVectors(t,r);let h=lo.dot($f),u=co.dot($f);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(lo,o);Zf.subVectors(t,s);let p=lo.dot(Zf),m=co.dot(Zf);if(m>=0&&p<=m)return e.copy(s);let b=p*c-l*m;if(b<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(co,a);let v=h*m-p*u;if(v<=0&&u-h>=0&&p-m>=0)return X0.subVectors(s,r),a=(u-h)/(u-h+(p-m)),e.copy(r).addScaledVector(X0,a);let g=1/(v+b+f);return o=b*g,a=f*g,e.copy(i).addScaledVector(lo,o).addScaledVector(co,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function Qf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=le.workingColorSpace){if(t=Dd(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Qf(o,s,t+1/3),this.g=Qf(o,s,t),this.b=Qf(o,s,t-1/3)}return le.colorSpaceToWorking(this,r),this}setStyle(t,e=qn){function i(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let i=Yx[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return le.workingToColorSpace(pn.copy(this),t),Math.round(ie(pn.r*255,0,255))*65536+Math.round(ie(pn.g*255,0,255))*256+Math.round(ie(pn.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(pn.copy(this),e);let i=pn.r,r=pn.g,s=pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=qn){le.workingToColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,r=pn.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ur),this.setHSL(Ur.h+t,Ur.s+e,Ur.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ur),t.getHSL(Tc);let i=Ca(Ur.h,Tc.h,e),r=Ca(Ur.s,Tc.s,e),s=Ca(Ur.l,Tc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ft;Ft.NAMES=Yx;var Dw=0,Ci=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dw++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=ms,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(i.blending=this.blending),this.side!==fr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Xc&&(i.blendDst=this.blendDst),this.blendEquation!==Fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ud&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zi=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new J,Ac=new Yt,Lw=0,mn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lw++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hd,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ac.fromBufferAttribute(this,e),Ac.applyMatrix3(t),this.setXY(e,Ac.x,Ac.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=po(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=po(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=po(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=po(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=po(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),r=Mn(r,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hd&&(t.usage=this.usage),t}};var Ua=class extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oa=class extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Me=class extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Nw=0,ii=new Ue,td=new Xe,uo=new J,Xn=new Br,Ta=new Br,Je=new J,Be=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nw++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pd(t)?Oa:Ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Kt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return td.lookAt(t),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Br);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Xn.min,Ta.min),Xn.expandByPoint(Je),Je.addVectors(Xn.max,Ta.max),Xn.expandByPoint(Je)):(Xn.expandByPoint(Ta.min),Xn.expandByPoint(Ta.max))}Xn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Je.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Je));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(uo.fromBufferAttribute(t,c),Je.add(uo)),r=Math.max(r,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let d=0;d<i.count;d++)a[d]=new J,l[d]=new J;let c=new J,h=new J,u=new J,f=new Yt,p=new Yt,m=new Yt,b=new J,v=new J;function g(d,x,_){c.fromBufferAttribute(i,d),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,_),f.fromBufferAttribute(s,d),p.fromBufferAttribute(s,x),m.fromBufferAttribute(s,_),h.sub(c),u.sub(c),p.sub(f),m.sub(f);let M=1/(p.x*m.y-m.x*p.y);isFinite(M)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(M),v.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(M),a[d].add(b),a[x].add(b),a[_].add(b),l[d].add(v),l[x].add(v),l[_].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let d=0,x=y.length;d<x;++d){let _=y[d],M=_.start,E=_.count;for(let R=M,L=M+E;R<L;R+=3)g(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let P=new J,S=new J,D=new J,w=new J;function F(d){D.fromBufferAttribute(r,d),w.copy(D);let x=a[d];P.copy(x),P.sub(D.multiplyScalar(D.dot(x))).normalize(),S.crossVectors(w,x);let M=S.dot(l[d])<0?-1:1;o.setXYZW(d,P.x,P.y,P.z,M)}for(let d=0,x=y.length;d<x;++d){let _=y[d],M=_.start,E=_.count;for(let R=M,L=M+E;R<L;R+=3)F(t.getX(R+0)),F(t.getX(R+1)),F(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new J,s=new J,o=new J,a=new J,l=new J,c=new J,h=new J,u=new J;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),b=t.getX(f+1),v=t.getX(f+2);r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,b),o.fromBufferAttribute(e,v),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let b=0,v=l.length;b<v;b++){a.isInterleavedBufferAttribute?p=l[b]*a.data.stride+a.offset:p=l[b]*h;for(let g=0;g<h;g++)f[m++]=c[p++]}return new mn(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},q0=new Ue,hs=new vs,Cc=new bs,Y0=new J,Rc=new J,Pc=new J,Ic=new J,ed=new J,Dc=new J,$0=new J,Lc=new J,xn=class extends Xe{constructor(t=new Be,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Dc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(ed.fromBufferAttribute(u,t),o?Dc.addScaledVector(ed,h):Dc.addScaledVector(ed.sub(e),h))}e.add(Dc)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(s),hs.copy(t.ray).recast(t.near),!(Cc.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Cc,Y0)===null||hs.origin.distanceToSquared(Y0)>(t.far-t.near)**2))&&(q0.copy(s).invert(),hs.copy(t.ray).applyMatrix4(q0),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,b=f.length;m<b;m++){let v=f[m],g=o[v.materialIndex],y=Math.max(v.start,p.start),P=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let S=y,D=P;S<D;S+=3){let w=a.getX(S),F=a.getX(S+1),d=a.getX(S+2);r=Nc(this,g,t,i,c,h,u,w,F,d),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let m=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let v=m,g=b;v<g;v+=3){let y=a.getX(v),P=a.getX(v+1),S=a.getX(v+2);r=Nc(this,o,t,i,c,h,u,y,P,S),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,b=f.length;m<b;m++){let v=f[m],g=o[v.materialIndex],y=Math.max(v.start,p.start),P=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let S=y,D=P;S<D;S+=3){let w=S,F=S+1,d=S+2;r=Nc(this,g,t,i,c,h,u,w,F,d),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let m=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let v=m,g=b;v<g;v+=3){let y=v,P=v+1,S=v+2;r=Nc(this,o,t,i,c,h,u,y,P,S),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function Uw(n,t,e,i,r,s,o,a){let l;if(t.side===En?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===fr,a),l===null)return null;Lc.copy(a),Lc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lc);return c<e.near||c>e.far?null:{distance:c,point:Lc.clone(),object:n}}function Nc(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Rc),n.getVertexPosition(l,Pc),n.getVertexPosition(c,Ic);let h=Uw(n,t,e,i,Rc,Pc,Ic,$0);if(h){let u=new J;ur.getBarycoord($0,Rc,Pc,Ic,u),r&&(h.uv=ur.getInterpolatedAttribute(r,a,l,c,u,new Yt)),s&&(h.uv1=ur.getInterpolatedAttribute(s,a,l,c,u,new Yt)),o&&(h.normal=ur.getInterpolatedAttribute(o,a,l,c,u,new J),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new J,materialIndex:0};ur.getNormal(Rc,Pc,Ic,f.normal),h.face=f,h.barycoord=u}return h}var yo=class n extends Be{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,o,s,0),m("z","y","x",1,-1,i,e,-t,o,s,1),m("x","z","y",1,1,t,i,e,r,o,2),m("x","z","y",1,-1,t,i,-e,r,o,3),m("x","y","z",1,-1,t,e,i,r,s,4),m("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function m(b,v,g,y,P,S,D,w,F,d,x){let _=S/F,M=D/d,E=S/2,R=D/2,L=w/2,I=F+1,N=d+1,O=0,U=0,z=new J;for(let X=0;X<N;X++){let $=X*M-R;for(let tt=0;tt<I;tt++){let it=tt*_-E;z[b]=it*y,z[v]=$*P,z[g]=L,c.push(z.x,z.y,z.z),z[b]=0,z[v]=0,z[g]=w>0?1:-1,h.push(z.x,z.y,z.z),u.push(tt/F),u.push(1-X/d),O+=1}}for(let X=0;X<d;X++)for(let $=0;$<F;$++){let tt=f+$+I*X,it=f+$+I*(X+1),ht=f+($+1)+I*(X+1),rt=f+($+1)+I*X;l.push(tt,it,rt),l.push(it,ht,rt),U+=6}a.addGroup(p,U,x),p+=U,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let r in i)t[r]=i[r]}return t}function Ow(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var $x={clone:As,merge:gn},Fw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fw,this.fragmentShader=Bw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Ow(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Fa=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Or=new J,Z0=new Yt,j0=new Yt,rn=class extends Fa{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Or.x,Or.y).multiplyScalar(-t/Or.z),Or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Or.x,Or.y).multiplyScalar(-t/Or.z)}getViewSize(t,e){return this.getViewBounds(t,Z0,j0),e.subVectors(j0,Z0)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ho=-90,fo=1,Jc=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rn(ho,fo,t,e);r.layers=this.layers,this.add(r);let s=new rn(ho,fo,t,e);s.layers=this.layers,this.add(s);let o=new rn(ho,fo,t,e);o.layers=this.layers,this.add(o);let a=new rn(ho,fo,t,e);a.layers=this.layers,this.add(a);let l=new rn(ho,fo,t,e);l.layers=this.layers,this.add(l);let c=new rn(ho,fo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ba=class extends Sn{constructor(t=[],e=Ss,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qc=class extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ba(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new yo(5,5,5),s=new ai({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Gi});s.uniforms.tEquirect.value=e;let o=new xn(r,s),a=e.minFilter;return e.minFilter===Gr&&(e.minFilter=$n),new Jc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},ps=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},kw={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,i),g=this._getHandJoint(c,b);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ps;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ka=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var tu=class extends Sn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=In,h=In,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nd=new J,Vw=new J,zw=new Kt,ri=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=nd.subVectors(i,e).cross(Vw.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(nd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zw.getNormalMatrix(t),r=this.coplanarPoint(nd).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new bs,Hw=new Yt(.5,.5),Uc=new J,Mo=class{constructor(t=new ri,e=new ri,i=new ri,r=new ri,s=new ri,o=new ri){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],p=s[7],m=s[8],b=s[9],v=s[10],g=s[11],y=s[12],P=s[13],S=s[14],D=s[15];if(r[0].setComponents(c-o,p-h,g-m,D-y).normalize(),r[1].setComponents(c+o,p+h,g+m,D+y).normalize(),r[2].setComponents(c+a,p+u,g+b,D+P).normalize(),r[3].setComponents(c-a,p-u,g-b,D-P).normalize(),i)r[4].setComponents(l,f,v,S).normalize(),r[5].setComponents(c-l,p-f,g-v,D-S).normalize();else if(r[4].setComponents(c-l,p-f,g-v,D-S).normalize(),e===Ai)r[5].setComponents(c+l,p+f,g+v,D+S).normalize();else if(e===Ia)r[5].setComponents(l,f,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=Hw.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Uc.x=r.normal.x>0?t.max.x:t.min.x,Uc.y=r.normal.y>0?t.max.y:t.min.y,Uc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zn=class extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},eu=new J,nu=new J,K0=new Ue,Aa=new vs,Oc=new bs,id=new J,J0=new J,ys=class extends Xe{constructor(t=new Be,e=new Zn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)eu.fromBufferAttribute(e,r-1),nu.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=eu.distanceTo(nu);t.setAttribute("lineDistance",new Me(i,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(r),Oc.radius+=s,t.ray.intersectsSphere(Oc)===!1)return;K0.copy(r).invert(),Aa.copy(t.ray).applyMatrix4(K0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let b=p,v=m-1;b<v;b+=c){let g=h.getX(b),y=h.getX(b+1),P=Fc(this,t,Aa,l,g,y,b);P&&e.push(P)}if(this.isLineLoop){let b=h.getX(m-1),v=h.getX(p),g=Fc(this,t,Aa,l,b,v,m-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let b=p,v=m-1;b<v;b+=c){let g=Fc(this,t,Aa,l,b,b+1,b);g&&e.push(g)}if(this.isLineLoop){let b=Fc(this,t,Aa,l,m-1,p,m-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Fc(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(eu.fromBufferAttribute(a,r),nu.fromBufferAttribute(a,s),e.distanceSqToSegment(eu,nu,id,J0)>i)return;id.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(id);if(!(c<t.near||c>t.far))return{distance:c,point:J0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Q0=new J,tx=new J,dr=class extends ys{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)Q0.fromBufferAttribute(e,r),tx.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Q0.distanceTo(tx);t.setAttribute("lineDistance",new Me(i,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Va=class extends Sn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},za=class extends Sn{constructor(t,e,i=Wr,r,s,o,a=In,l=In,c,h=go,u=1){if(h!==go&&h!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ha=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var iu=class n extends Be{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],p=[],m=0,b=[],v=i/2,g=0;y(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(p,2));function y(){let S=new J,D=new J,w=0,F=(e-t)/i;for(let d=0;d<=s;d++){let x=[],_=d/s,M=_*(e-t)+t;for(let E=0;E<=r;E++){let R=E/r,L=R*l+a,I=Math.sin(L),N=Math.cos(L);D.x=M*I,D.y=-_*i+v,D.z=M*N,u.push(D.x,D.y,D.z),S.set(I,F,N).normalize(),f.push(S.x,S.y,S.z),p.push(R,1-_),x.push(m++)}b.push(x)}for(let d=0;d<r;d++)for(let x=0;x<s;x++){let _=b[x][d],M=b[x+1][d],E=b[x+1][d+1],R=b[x][d+1];(t>0||x!==0)&&(h.push(_,M,R),w+=3),(e>0||x!==s-1)&&(h.push(M,E,R),w+=3)}c.addGroup(g,w,0),g+=w}function P(S){let D=m,w=new Yt,F=new J,d=0,x=S===!0?t:e,_=S===!0?1:-1;for(let E=1;E<=r;E++)u.push(0,v*_,0),f.push(0,_,0),p.push(.5,.5),m++;let M=m;for(let E=0;E<=r;E++){let L=E/r*l+a,I=Math.cos(L),N=Math.sin(L);F.x=x*N,F.y=v*_,F.z=x*I,u.push(F.x,F.y,F.z),f.push(0,_,0),w.x=I*.5+.5,w.y=N*.5*_+.5,p.push(w.x,w.y),m++}for(let E=0;E<r;E++){let R=D+E,L=M+E;S===!0?h.push(L,L+1,R):h.push(L+1,L,R),d+=3}c.addGroup(g,d,S===!0?1:2),g+=d}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ru=class n extends iu{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bc=new J,kc=new J,rd=new J,Vc=new ur,Ga=class extends Be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(mo*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},p=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:b,b:v,c:g}=Vc;if(b.fromBufferAttribute(a,c[0]),v.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Vc.getNormal(rd),u[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,u[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let P=(y+1)%3,S=u[y],D=u[P],w=Vc[h[y]],F=Vc[h[P]],d=`${S}_${D}`,x=`${D}_${S}`;x in f&&f[x]?(rd.dot(f[x].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(F.x,F.y,F.z)),f[x]=null):d in f||(f[d]={index0:c[y],index1:c[P],normal:rd.clone()})}}for(let m in f)if(f[m]){let{index0:b,index1:v}=f[m];Bc.fromBufferAttribute(a,b),kc.fromBufferAttribute(a,v),p.push(Bc.x,Bc.y,Bc.z),p.push(kc.x,kc.y,kc.z)}this.setAttribute("position",new Me(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var ws=class n extends Be{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,p=[],m=[],b=[],v=[];for(let g=0;g<h;g++){let y=g*f-o;for(let P=0;P<c;P++){let S=P*u-s;m.push(S,-y,0),b.push(0,0,1),v.push(P/a),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let P=y+c*g,S=y+c*(g+1),D=y+1+c*(g+1),w=y+1+c*g;p.push(P,S,w),p.push(S,D,w)}this.setIndex(p),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(b,3)),this.setAttribute("uv",new Me(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wa=class extends Ci{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xa=class extends Ci{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},qa=class extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},su=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ou=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Gw(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ms=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];t:{e:{let o;n:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break e}o=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},au=class extends Ms{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ld:s=t,a=2*e-i;break;case cd:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ld:o=t,l=2*i-e;break;case cd:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(r-e),b=m*m,v=b*m,g=-f*v+2*f*b-f*m,y=(1+f)*v+(-1.5-2*f)*b+(-.5+f)*m+1,P=(-1-p)*v+(1.5+p)*b+.5*m,S=p*v-p*b;for(let D=0;D!==a;++D)s[D]=g*o[h+D]+y*o[c+D]+P*o[l+D]+S*o[u+D];return s}},lu=class extends Ms{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},cu=class extends Ms{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},jn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zc(e,this.TimeBufferType),this.values=zc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:zc(t.times,Array),values:zc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new au(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case $c:e=this.InterpolantFactoryMethodLinear;break;case Gc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Gw(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let m=0;m!==i;++m){let b=e[u+m];if(b!==e[f+m]||b!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=$c;var kr=class extends jn{constructor(t,e,i){super(t,e,i)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Ra;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends jn{constructor(t,e,i,r){super(t,e,i,r)}};uu.prototype.ValueTypeName="color";var hu=class extends jn{constructor(t,e,i,r){super(t,e,i,r)}};hu.prototype.ValueTypeName="number";var fu=class extends Ms{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)si.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ya=class extends jn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new fu(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends jn{constructor(t,e,i){super(t,e,i)}};Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Ra;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends jn{constructor(t,e,i,r){super(t,e,i,r)}};du.prototype.ValueTypeName="vector";var pu=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zx=new pu,mu=class{constructor(t){this.manager=t!==void 0?t:Zx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mu.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var sd=new Ue,ex=new J,nx=new J,fd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ex.setFromMatrixPosition(t.matrixWorld),e.position.copy(ex),nx.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nx),e.updateMatrixWorld(),sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dd=class extends fd{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=_s*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Za=class extends $a{constructor(t,e,i=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new dd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var So=class extends Fa{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ja=class extends $a{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var xu=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ud="\\[\\]\\.:\\/",Ww=new RegExp("["+Ud+"]","g"),Od="[^"+Ud+"]",Xw="[^"+Ud.replace("\\.","")+"]",qw=/((?:WC+[\/:])*)/.source.replace("WC",Od),Yw=/(WCOD+)?/.source.replace("WCOD",Xw),$w=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Od),Zw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Od),jw=new RegExp("^"+qw+Yw+$w+Zw+"$"),Kw=["material","materials","bones","map"],pd=class{constructor(t,e,i){let r=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ww,"")}static parseTrackName(t){let e=jw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Kw.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=pd;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QD=new Float32Array(1);var Eo=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ka=class extends dr{constructor(t=10,e=10,i=4473924,r=8947848){i=new Ft(i),r=new Ft(r);let s=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,p=0,m=-a;f<=e;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let b=f===s?i:r;b.toArray(c,p),p+=3,b.toArray(c,p),p+=3,b.toArray(c,p),p+=3,b.toArray(c,p),p+=3}let h=new Be;h.setAttribute("position",new Me(l,3)),h.setAttribute("color",new Me(c,3));let u=new Zn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var ix=new J,Hc,od,Ja=class extends Xe{constructor(t=new J(0,0,1),e=new J(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",Hc===void 0&&(Hc=new Be,Hc.setAttribute("position",new Me([0,0,0,0,1,0],3)),od=new ru(.5,1,5,1),od.translate(0,-.5,0)),this.position.copy(e),this.line=new ys(Hc,new Zn({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new xn(od,new zi({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,s,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{ix.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(ix,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Qa=class extends dr{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Be;r.setAttribute("position",new Me(e,3)),r.setAttribute("color",new Me(i,3));let s=new Zn({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(t,e,i){let r=new Ft,s=this.geometry.attributes.color.array;return r.set(t),r.toArray(s,0),r.toArray(s,3),r.set(e),r.toArray(s,6),r.toArray(s,9),r.set(i),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};var tl=class extends ki{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){Wt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Fd(n,t,e,i){let r=Jw(i);switch(e){case Ed:return n*t;case Ad:return n*t/r.components*r.byteLength;case Pu:return n*t/r.components*r.byteLength;case Iu:return n*t*2/r.components*r.byteLength;case Du:return n*t*2/r.components*r.byteLength;case Td:return n*t*3/r.components*r.byteLength;case li:return n*t*4/r.components*r.byteLength;case Lu:return n*t*4/r.components*r.byteLength;case rl:case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uu:case Fu:return Math.max(n,16)*Math.max(t,8)/4;case Nu:case Ou:return Math.max(n,8)*Math.max(t,8)/2;case Bu:case ku:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ju:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ku:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ju:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case eh:case nh:case ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rh:case sh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jw(n){switch(n){case Ri:case yd:return{byteLength:1,components:1};case To:case wd:case Ts:return{byteLength:2,components:1};case Cu:case Ru:return{byteLength:2,components:4};case Wr:case Au:case Wi:return{byteLength:4,components:1};case Md:case Sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function _g(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function tM(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],b=u[p];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++f,u[f]=b)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let b=u[p];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var eM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,iM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,uM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,MM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,SM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,EM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,TM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,AM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,PM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,IM="gl_FragColor = linearToOutputTexel( gl_FragColor );",DM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,NM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,UM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,OM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,BM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,GM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,WM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,YM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$M=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,KM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,JM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,QM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,eS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,uS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_S=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,MS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,SS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ES=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,PS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,US=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,FS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,BS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,VS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,HS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,WS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$S=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ZS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,QS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,aE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,uE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_E=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ME=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,EE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,RE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,PE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,DE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,LE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:eM,alphahash_pars_fragment:nM,alphamap_fragment:iM,alphamap_pars_fragment:rM,alphatest_fragment:sM,alphatest_pars_fragment:oM,aomap_fragment:aM,aomap_pars_fragment:lM,batching_pars_vertex:cM,batching_vertex:uM,begin_vertex:hM,beginnormal_vertex:fM,bsdfs:dM,iridescence_fragment:pM,bumpmap_pars_fragment:mM,clipping_planes_fragment:xM,clipping_planes_pars_fragment:gM,clipping_planes_pars_vertex:_M,clipping_planes_vertex:bM,color_fragment:vM,color_pars_fragment:yM,color_pars_vertex:wM,color_vertex:MM,common:SM,cube_uv_reflection_fragment:EM,defaultnormal_vertex:TM,displacementmap_pars_vertex:AM,displacementmap_vertex:CM,emissivemap_fragment:RM,emissivemap_pars_fragment:PM,colorspace_fragment:IM,colorspace_pars_fragment:DM,envmap_fragment:LM,envmap_common_pars_fragment:NM,envmap_pars_fragment:UM,envmap_pars_vertex:OM,envmap_physical_pars_fragment:YM,envmap_vertex:FM,fog_vertex:BM,fog_pars_vertex:kM,fog_fragment:VM,fog_pars_fragment:zM,gradientmap_pars_fragment:HM,lightmap_pars_fragment:GM,lights_lambert_fragment:WM,lights_lambert_pars_fragment:XM,lights_pars_begin:qM,lights_toon_fragment:$M,lights_toon_pars_fragment:ZM,lights_phong_fragment:jM,lights_phong_pars_fragment:KM,lights_physical_fragment:JM,lights_physical_pars_fragment:QM,lights_fragment_begin:tS,lights_fragment_maps:eS,lights_fragment_end:nS,logdepthbuf_fragment:iS,logdepthbuf_pars_fragment:rS,logdepthbuf_pars_vertex:sS,logdepthbuf_vertex:oS,map_fragment:aS,map_pars_fragment:lS,map_particle_fragment:cS,map_particle_pars_fragment:uS,metalnessmap_fragment:hS,metalnessmap_pars_fragment:fS,morphinstance_vertex:dS,morphcolor_vertex:pS,morphnormal_vertex:mS,morphtarget_pars_vertex:xS,morphtarget_vertex:gS,normal_fragment_begin:_S,normal_fragment_maps:bS,normal_pars_fragment:vS,normal_pars_vertex:yS,normal_vertex:wS,normalmap_pars_fragment:MS,clearcoat_normal_fragment_begin:SS,clearcoat_normal_fragment_maps:ES,clearcoat_pars_fragment:TS,iridescence_pars_fragment:AS,opaque_fragment:CS,packing:RS,premultiplied_alpha_fragment:PS,project_vertex:IS,dithering_fragment:DS,dithering_pars_fragment:LS,roughnessmap_fragment:NS,roughnessmap_pars_fragment:US,shadowmap_pars_fragment:OS,shadowmap_pars_vertex:FS,shadowmap_vertex:BS,shadowmask_pars_fragment:kS,skinbase_vertex:VS,skinning_pars_vertex:zS,skinning_vertex:HS,skinnormal_vertex:GS,specularmap_fragment:WS,specularmap_pars_fragment:XS,tonemapping_fragment:qS,tonemapping_pars_fragment:YS,transmission_fragment:$S,transmission_pars_fragment:ZS,uv_pars_fragment:jS,uv_pars_vertex:KS,uv_vertex:JS,worldpos_vertex:QS,background_vert:tE,background_frag:eE,backgroundCube_vert:nE,backgroundCube_frag:iE,cube_vert:rE,cube_frag:sE,depth_vert:oE,depth_frag:aE,distanceRGBA_vert:lE,distanceRGBA_frag:cE,equirect_vert:uE,equirect_frag:hE,linedashed_vert:fE,linedashed_frag:dE,meshbasic_vert:pE,meshbasic_frag:mE,meshlambert_vert:xE,meshlambert_frag:gE,meshmatcap_vert:_E,meshmatcap_frag:bE,meshnormal_vert:vE,meshnormal_frag:yE,meshphong_vert:wE,meshphong_frag:ME,meshphysical_vert:SE,meshphysical_frag:EE,meshtoon_vert:TE,meshtoon_frag:AE,points_vert:CE,points_frag:RE,shadow_vert:PE,shadow_frag:IE,sprite_vert:DE,sprite_frag:LE},yt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Xi={basic:{uniforms:gn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:gn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:gn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:gn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:gn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:gn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:gn([yt.points,yt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:gn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:gn([yt.common,yt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:gn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:gn([yt.sprite,yt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:gn([yt.common,yt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:gn([yt.lights,yt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Xi.physical={uniforms:gn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var lh={r:0,b:0,g:0},Cs=new oi,NE=new Ue;function UE(n,t,e,i,r,s,o){let a=new Ft(0),l=s===!0?0:1,c,h,u=null,f=0,p=null;function m(P){let S=P.isScene===!0?P.background:null;return S&&S.isTexture&&(S=(P.backgroundBlurriness>0?e:t).get(S)),S}function b(P){let S=!1,D=m(P);D===null?g(a,l):D&&D.isColor&&(g(D,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(P,S){let D=m(S);D&&(D.isCubeTexture||D.mapping===nl)?(h===void 0&&(h=new xn(new yo(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:As(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,F,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Cs.copy(S.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(NE.makeRotationFromEuler(Cs)),h.material.toneMapped=le.getTransfer(D.colorSpace)!==fe,(u!==D||f!==D.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=D,f=D.version,p=n.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new xn(new ws(2,2),new ai({name:"BackgroundMaterial",uniforms:As(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=le.getTransfer(D.colorSpace)!==fe,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||f!==D.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=D,f=D.version,p=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function g(P,S){P.getRGB(lh,Nd(n)),i.buffers.color.setClear(lh.r,lh.g,lh.b,S,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(P,S=1){a.set(P),l=S,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,g(a,l)},render:b,addToRenderList:v,dispose:y}}function OE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(_,M,E,R,L){let I=!1,N=u(R,E,M);s!==N&&(s=N,c(s.object)),I=p(_,R,E,L),I&&m(_,R,E,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,S(_,M,E,R),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,M,E){let R=E.wireframe===!0,L=i[_.id];L===void 0&&(L={},i[_.id]=L);let I=L[M.id];I===void 0&&(I={},L[M.id]=I);let N=I[R];return N===void 0&&(N=f(l()),I[R]=N),N}function f(_){let M=[],E=[],R=[];for(let L=0;L<e;L++)M[L]=0,E[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:E,attributeDivisors:R,object:_,attributes:{},index:null}}function p(_,M,E,R){let L=s.attributes,I=M.attributes,N=0,O=E.getAttributes();for(let U in O)if(O[U].location>=0){let X=L[U],$=I[U];if($===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),X===void 0||X.attribute!==$||$&&X.data!==$.data)return!0;N++}return s.attributesNum!==N||s.index!==R}function m(_,M,E,R){let L={},I=M.attributes,N=0,O=E.getAttributes();for(let U in O)if(O[U].location>=0){let X=I[U];X===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(X=_.instanceColor));let $={};$.attribute=X,X&&X.data&&($.data=X.data),L[U]=$,N++}s.attributes=L,s.attributesNum=N,s.index=R}function b(){let _=s.newAttributes;for(let M=0,E=_.length;M<E;M++)_[M]=0}function v(_){g(_,0)}function g(_,M){let E=s.newAttributes,R=s.enabledAttributes,L=s.attributeDivisors;E[_]=1,R[_]===0&&(n.enableVertexAttribArray(_),R[_]=1),L[_]!==M&&(n.vertexAttribDivisor(_,M),L[_]=M)}function y(){let _=s.newAttributes,M=s.enabledAttributes;for(let E=0,R=M.length;E<R;E++)M[E]!==_[E]&&(n.disableVertexAttribArray(E),M[E]=0)}function P(_,M,E,R,L,I,N){N===!0?n.vertexAttribIPointer(_,M,E,L,I):n.vertexAttribPointer(_,M,E,R,L,I)}function S(_,M,E,R){b();let L=R.attributes,I=E.getAttributes(),N=M.defaultAttributeValues;for(let O in I){let U=I[O];if(U.location>=0){let z=L[O];if(z===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let X=z.normalized,$=z.itemSize,tt=t.get(z);if(tt===void 0)continue;let it=tt.buffer,ht=tt.type,rt=tt.bytesPerElement,q=ht===n.INT||ht===n.UNSIGNED_INT||z.gpuType===Au;if(z.isInterleavedBufferAttribute){let K=z.data,ft=K.stride,lt=z.offset;if(K.isInstancedInterleavedBuffer){for(let mt=0;mt<U.locationSize;mt++)g(U.location+mt,K.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<U.locationSize;mt++)v(U.location+mt);n.bindBuffer(n.ARRAY_BUFFER,it);for(let mt=0;mt<U.locationSize;mt++)P(U.location+mt,$/U.locationSize,ht,X,ft*rt,(lt+$/U.locationSize*mt)*rt,q)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)g(U.location+K,z.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let K=0;K<U.locationSize;K++)v(U.location+K);n.bindBuffer(n.ARRAY_BUFFER,it);for(let K=0;K<U.locationSize;K++)P(U.location+K,$/U.locationSize,ht,X,$*rt,$/U.locationSize*K*rt,q)}}else if(N!==void 0){let X=N[O];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(U.location,X);break;case 3:n.vertexAttrib3fv(U.location,X);break;case 4:n.vertexAttrib4fv(U.location,X);break;default:n.vertexAttrib1fv(U.location,X)}}}}y()}function D(){d();for(let _ in i){let M=i[_];for(let E in M){let R=M[E];for(let L in R)h(R[L].object),delete R[L];delete M[E]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;let M=i[_.id];for(let E in M){let R=M[E];for(let L in R)h(R[L].object),delete R[L];delete M[E]}delete i[_.id]}function F(_){for(let M in i){let E=i[M];if(E[_.id]===void 0)continue;let R=E[_.id];for(let L in R)h(R[L].object),delete R[L];delete E[_.id]}}function d(){x(),o=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:d,resetDefaultState:x,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:F,initAttributes:b,enableAttribute:v,disableUnusedAttributes:y}}function FE(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b]*f[b];e.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function BE(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(F){return!(F!==li&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let d=F===Ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==Ri&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Wi&&!d)}function l(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:y,maxVaryings:P,maxFragmentUniforms:S,vertexTextures:D,maxSamples:w}}function kE(n){let t=this,e=null,i=0,r=!1,s=!1,o=new ri,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||r;return r=f,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,b=u.clipIntersection,v=u.clipShadows,g=n.get(u);if(!r||m===null||m.length===0||s&&!v)s?h(null):c();else{let y=s?0:i,P=y*4,S=g.clippingState||null;l.value=S,S=h(m,f,P,p);for(let D=0;D!==P;++D)S[D]=e[D];g.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,m){let b=u!==null?u.length:0,v=null;if(b!==0){if(v=l.value,m!==!0||v===null){let g=p+b*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(v===null||v.length<g)&&(v=new Float32Array(g));for(let P=0,S=p;P!==b;++P,S+=4)o.copy(u[P]).applyMatrix4(y,a),o.normal.toArray(v,S),v[S+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}function VE(n){let t=new WeakMap;function e(o,a){return a===Su?o.mapping=Ss:a===Eu&&(o.mapping=Es),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Su||a===Eu)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Xr=4,jx=[.125,.215,.35,.446,.526,.582],Ps=20,zE=256,cl=new So,Kx=new Ft,Bd=null,kd=0,Vd=0,zd=!1,HE=new J,uh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=HE}=s;Bd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),Vd=this._renderer.getActiveMipmapLevel(),zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Bd,kd,Vd),this._renderer.xr.enabled=zd,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),Vd=this._renderer.getActiveMipmapLevel(),zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Ts,format:li,colorSpace:gs,depthBuffer:!1},r=Jx(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jx(t,e,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=GE(s)),this._blurMaterial=XE(s,t,e),this._ggxMaterial=WE(s,t,e)}return r}_compileMaterial(t){let e=new xn(new Be,t);this._renderer.compile(e,cl)}_sceneToCubeUV(t,e,i,r,s){let l=new rn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Kx),u.toneMapping=pr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xn(new yo,new zi({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,v=b.material,g=!1,y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,g=!0):(v.color.copy(Kx),g=!0);for(let P=0;P<6;P++){let S=P%3;S===0?(l.up.set(0,c[P],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[P],s.y,s.z)):S===1?(l.up.set(0,0,c[P]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[P],s.z)):(l.up.set(0,c[P],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[P]));let D=this._cubeSize;Po(r,S*D,P>2?D:0,D,D),u.setRenderTarget(r),g&&u.render(b,l),u.render(t,l)}u.toneMapping=p,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Ss||t.mapping===Es;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qx());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Po(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,cl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=i}_applyGGXFilter(t,e,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=.05+c*.95,p=u*f,{_lodMax:m}=this,b=this._sizeLods[i],v=3*b*(i>m-Xr?i-m+Xr:0),g=4*(this._cubeSize-b);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=m-e,Po(s,v,g,3*b,2*b),r.setRenderTarget(s),r.render(a,cl),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=m-i,Po(t,v,g,3*b,2*b),r.setRenderTarget(t),r.render(a,cl)}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&re("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[r];u.material=c;let f=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ps-1),b=s/m,v=isFinite(s)?1+Math.floor(h*b):Ps;v>Ps&&Wt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ps}`);let g=[],y=0;for(let F=0;F<Ps;++F){let d=F/b,x=Math.exp(-d*d/2);g.push(x),F===0?y+=x:F<v&&(y+=2*x)}for(let F=0;F<g.length;F++)g[F]=g[F]/y;f.envMap.value=t.texture,f.samples.value=v,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:P}=this;f.dTheta.value=m,f.mipInt.value=P-i;let S=this._sizeLods[r],D=3*S*(r>P-Xr?r-P+Xr:0),w=4*(this._cubeSize-S);Po(e,D,w,3*S,2*S),l.setRenderTarget(e),l.render(u,cl)}};function GE(n){let t=[],e=[],i=[],r=n,s=n-Xr+1+jx.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Xr?l=jx[o-n+Xr-1]:o===0&&(l=0),e.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,b=3,v=2,g=1,y=new Float32Array(b*m*p),P=new Float32Array(v*m*p),S=new Float32Array(g*m*p);for(let w=0;w<p;w++){let F=w%3*2/3-1,d=w>2?0:-1,x=[F,d,0,F+2/3,d,0,F+2/3,d+1,0,F,d,0,F+2/3,d+1,0,F,d+1,0];y.set(x,b*m*w),P.set(f,v*m*w);let _=[w,w,w,w,w,w];S.set(_,g*m*w)}let D=new Be;D.setAttribute("position",new mn(y,b)),D.setAttribute("uv",new mn(P,v)),D.setAttribute("faceIndex",new mn(S,g)),i.push(new xn(D,null)),r>Xr&&r--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function Jx(n,t,e){let i=new Vi(n,t,e);return i.texture.mapping=nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Po(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function WE(n,t,e){return new ai({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:zE,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function XE(n,t,e){let i=new Float32Array(Ps),r=new J(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Qx(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function tg(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function fh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qE(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Su||l===Eu,h=l===Ss||l===Es;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new uh(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(e===null&&(e=new uh(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function YE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&bo("WebGLRenderer: "+i+" extension not supported."),r}}}function $E(n,t,e,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(t.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,m=u.attributes.position,b=0;if(p!==null){let y=p.array;b=p.version;for(let P=0,S=y.length;P<S;P+=3){let D=y[P+0],w=y[P+1],F=y[P+2];f.push(D,w,w,F,F,D)}}else if(m!==void 0){let y=m.array;b=m.version;for(let P=0,S=y.length/3-1;P<S;P+=3){let D=P+0,w=P+1,F=P+2;f.push(D,w,w,F,F,D)}}else return;let v=new(Pd(f)?Oa:Ua)(f,1);v.version=b;let g=s.get(u);g&&t.remove(g),s.set(u,v)}function h(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ZE(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*o),e.update(p,i,1)}function c(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,f*o,m),e.update(p,i,m))}function h(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,m);let v=0;for(let g=0;g<m;g++)v+=p[g];e.update(v,i,1)}function u(f,p,m,b){if(m===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<f.length;g++)c(f[g]/o,p[g],b[g]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,b,0,m);let g=0;for(let y=0;y<m;y++)g+=p[y]*b[y];e.update(g,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function KE(n,t,e){let i=new WeakMap,r=new Pe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let x=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],P=0;p===!0&&(P=1),m===!0&&(P=2),b===!0&&(P=3);let S=a.attributes.position.count*P,D=1;S>t.maxTextureSize&&(D=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*D*4*u),F=new La(w,S,D,u);F.type=Wi,F.needsUpdate=!0;let d=P*4;for(let _=0;_<u;_++){let M=v[_],E=g[_],R=y[_],L=S*D*4*_;for(let I=0;I<M.count;I++){let N=I*d;p===!0&&(r.fromBufferAttribute(M,I),w[L+N+0]=r.x,w[L+N+1]=r.y,w[L+N+2]=r.z,w[L+N+3]=0),m===!0&&(r.fromBufferAttribute(E,I),w[L+N+4]=r.x,w[L+N+5]=r.y,w[L+N+6]=r.z,w[L+N+7]=0),b===!0&&(r.fromBufferAttribute(R,I),w[L+N+8]=r.x,w[L+N+9]=r.y,w[L+N+10]=r.z,w[L+N+11]=R.itemSize===4?r.w:1)}}f={count:u,texture:F,size:new Yt(S,D)},i.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function JE(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var bg=new Sn,eg=new za(1,1),vg=new La,yg=new Kc,wg=new Ba,ng=[],ig=[],rg=new Float32Array(16),sg=new Float32Array(9),og=new Float32Array(4);function Do(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=ng[r];if(s===void 0&&(s=new Float32Array(r),ng[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function dh(n,t){let e=ig[t];e===void 0&&(e=new Int32Array(t),ig[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function QE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function tT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function eT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function nT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function iT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;og.set(i),n.uniformMatrix2fv(this.addr,!1,og),Ye(e,i)}}function rT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;sg.set(i),n.uniformMatrix3fv(this.addr,!1,sg),Ye(e,i)}}function sT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;rg.set(i),n.uniformMatrix4fv(this.addr,!1,rg),Ye(e,i)}}function oT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function aT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function lT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function cT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function uT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function fT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function dT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function pT(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(eg.compareFunction=Cd,s=eg):s=bg,e.setTexture2D(t||s,r)}function mT(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||yg,r)}function xT(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||wg,r)}function gT(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||vg,r)}function _T(n){switch(n){case 5126:return QE;case 35664:return tT;case 35665:return eT;case 35666:return nT;case 35674:return iT;case 35675:return rT;case 35676:return sT;case 5124:case 35670:return oT;case 35667:case 35671:return aT;case 35668:case 35672:return lT;case 35669:case 35673:return cT;case 5125:return uT;case 36294:return hT;case 36295:return fT;case 36296:return dT;case 35678:case 36198:case 36298:case 36306:case 35682:return pT;case 35679:case 36299:case 36307:return mT;case 35680:case 36300:case 36308:case 36293:return xT;case 36289:case 36303:case 36311:case 36292:return gT}}function bT(n,t){n.uniform1fv(this.addr,t)}function vT(n,t){let e=Do(t,this.size,2);n.uniform2fv(this.addr,e)}function yT(n,t){let e=Do(t,this.size,3);n.uniform3fv(this.addr,e)}function wT(n,t){let e=Do(t,this.size,4);n.uniform4fv(this.addr,e)}function MT(n,t){let e=Do(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ST(n,t){let e=Do(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ET(n,t){let e=Do(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function TT(n,t){n.uniform1iv(this.addr,t)}function AT(n,t){n.uniform2iv(this.addr,t)}function CT(n,t){n.uniform3iv(this.addr,t)}function RT(n,t){n.uniform4iv(this.addr,t)}function PT(n,t){n.uniform1uiv(this.addr,t)}function IT(n,t){n.uniform2uiv(this.addr,t)}function DT(n,t){n.uniform3uiv(this.addr,t)}function LT(n,t){n.uniform4uiv(this.addr,t)}function NT(n,t,e){let i=this.cache,r=t.length,s=dh(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||bg,s[o])}function UT(n,t,e){let i=this.cache,r=t.length,s=dh(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||yg,s[o])}function OT(n,t,e){let i=this.cache,r=t.length,s=dh(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||wg,s[o])}function FT(n,t,e){let i=this.cache,r=t.length,s=dh(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||vg,s[o])}function BT(n){switch(n){case 5126:return bT;case 35664:return vT;case 35665:return yT;case 35666:return wT;case 35674:return MT;case 35675:return ST;case 35676:return ET;case 5124:case 35670:return TT;case 35667:case 35671:return AT;case 35668:case 35672:return CT;case 35669:case 35673:return RT;case 5125:return PT;case 36294:return IT;case 36295:return DT;case 36296:return LT;case 35678:case 36198:case 36298:case 36306:case 35682:return NT;case 35679:case 36299:case 36307:return UT;case 35680:case 36300:case 36308:case 36293:return OT;case 36289:case 36303:case 36311:case 36292:return FT}}var Gd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_T(e.type)}},Wd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=BT(e.type)}},Xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Hd=/(\w+)(\])?(\[|\.)?/g;function ag(n,t){n.seq.push(t),n.map[t.id]=t}function kT(n,t,e){let i=n.name,r=i.length;for(Hd.lastIndex=0;;){let s=Hd.exec(i),o=Hd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ag(e,c===void 0?new Gd(a,n,t):new Wd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Xd(a),ag(e,u)),e=u}}}var Io=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);kT(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function lg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var VT=37297,zT=0;function HT(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var cg=new Kt;function GT(n){le._getMatrix(cg,le.workingColorSpace,n);let t=`mat3( ${cg.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Pa:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ug(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+HT(n.getShaderSource(t),a)}else return s}function WT(n,t){let e=GT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function XT(n,t){let e;switch(t){case Ax:e="Linear";break;case Cx:e="Reinhard";break;case Rx:e="Cineon";break;case Px:e="ACESFilmic";break;case Dx:e="AgX";break;case Lx:e="Neutral";break;case Ix:e="Custom";break;default:Wt("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new J;function qT(){le.getLuminanceCoefficients(ch);let n=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function $T(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ZT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ul(n){return n!==""}function hg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jT=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(n){return n.replace(jT,JT)}var KT=new Map;function JT(n,t){let e=ee[t];if(e===void 0){let i=KT.get(t);if(i!==void 0)e=ee[i],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return qd(e)}var QT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(n){return n.replace(QT,tA)}function tA(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function eA(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ox?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function nA(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ss:case Es:t="ENVMAP_TYPE_CUBE";break;case nl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iA(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function rA(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case el:t="ENVMAP_BLENDING_MULTIPLY";break;case Ex:t="ENVMAP_BLENDING_MIX";break;case Tx:t="ENVMAP_BLENDING_ADD";break}return t}function sA(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function oA(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=eA(e),c=nA(e),h=iA(e),u=rA(e),f=sA(e),p=YT(e),m=$T(s),b=r.createProgram(),v,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ul).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ul).join(`
`),g.length>0&&(g+=`
`)):(v=[pg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),g=[pg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pr?"#define TONE_MAPPING":"",e.toneMapping!==pr?ee.tonemapping_pars_fragment:"",e.toneMapping!==pr?XT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,WT("linearToOutputTexel",e.outputColorSpace),qT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ul).join(`
`)),o=qd(o),o=hg(o,e),o=fg(o,e),a=qd(a),a=hg(a,e),a=fg(a,e),o=dg(o),a=dg(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let P=y+v+o,S=y+g+a,D=lg(r,r.VERTEX_SHADER,P),w=lg(r,r.FRAGMENT_SHADER,S);r.attachShader(b,D),r.attachShader(b,w),e.index0AttributeName!==void 0?r.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function F(M){if(n.debug.checkShaderErrors){let E=r.getProgramInfoLog(b)||"",R=r.getShaderInfoLog(D)||"",L=r.getShaderInfoLog(w)||"",I=E.trim(),N=R.trim(),O=L.trim(),U=!0,z=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,D,w);else{let X=ug(r,D,"vertex"),$=ug(r,w,"fragment");re("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+I+`
`+X+`
`+$)}else I!==""?Wt("WebGLProgram: Program Info Log:",I):(N===""||O==="")&&(z=!1);z&&(M.diagnostics={runnable:U,programLog:I,vertexShader:{log:N,prefix:v},fragmentShader:{log:O,prefix:g}})}r.deleteShader(D),r.deleteShader(w),d=new Io(r,b),x=ZT(r,b)}let d;this.getUniforms=function(){return d===void 0&&F(this),d};let x;this.getAttributes=function(){return x===void 0&&F(this),x};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(b,VT)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zT++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=w,this}var aA=0,Yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $d(t),e.set(t,i)),i}},$d=class{constructor(t){this.id=aA++,this.code=t,this.usedTimes=0}};function lA(n,t,e,i,r,s,o){let a=new Na,l=new Yd,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(x){return c.add(x),x===0?"uv":`uv${x}`}function v(x,_,M,E,R){let L=E.fog,I=R.geometry,N=x.isMeshStandardMaterial?E.environment:null,O=(x.isMeshStandardMaterial?e:t).get(x.envMap||N),U=O&&O.mapping===nl?O.image.height:null,z=m[x.type];x.precision!==null&&(p=r.getMaxPrecision(x.precision),p!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=X!==void 0?X.length:0,tt=0;I.morphAttributes.position!==void 0&&(tt=1),I.morphAttributes.normal!==void 0&&(tt=2),I.morphAttributes.color!==void 0&&(tt=3);let it,ht,rt,q;if(z){let pe=Xi[z];it=pe.vertexShader,ht=pe.fragmentShader}else it=x.vertexShader,ht=x.fragmentShader,l.update(x),rt=l.getVertexShaderID(x),q=l.getFragmentShaderID(x);let K=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),lt=R.isInstancedMesh===!0,mt=R.isBatchedMesh===!0,pt=!!x.map,Bt=!!x.matcap,wt=!!O,vt=!!x.aoMap,G=!!x.lightMap,Ut=!!x.bumpMap,te=!!x.normalMap,ue=!!x.displacementMap,At=!!x.emissiveMap,de=!!x.metalnessMap,Dt=!!x.roughnessMap,kt=x.anisotropy>0,W=x.clearcoat>0,V=x.dispersion>0,Q=x.iridescence>0,ot=x.sheen>0,ct=x.transmission>0,st=kt&&!!x.anisotropyMap,Nt=W&&!!x.clearcoatMap,Mt=W&&!!x.clearcoatNormalMap,Vt=W&&!!x.clearcoatRoughnessMap,Lt=Q&&!!x.iridescenceMap,ut=Q&&!!x.iridescenceThicknessMap,gt=ot&&!!x.sheenColorMap,Xt=ot&&!!x.sheenRoughnessMap,Ht=!!x.specularMap,Tt=!!x.specularColorMap,$t=!!x.specularIntensityMap,Y=ct&&!!x.transmissionMap,St=ct&&!!x.thicknessMap,_t=!!x.gradientMap,bt=!!x.alphaMap,dt=x.alphaTest>0,at=!!x.alphaHash,Rt=!!x.extensions,Zt=pr;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let ve={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:ht,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:mt,batchingColor:mt&&R._colorsTexture!==null,instancing:lt,instancingColor:lt&&R.instanceColor!==null,instancingMorph:lt&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:gs,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:Bt,envMap:wt,envMapMode:wt&&O.mapping,envMapCubeUVHeight:U,aoMap:vt,lightMap:G,bumpMap:Ut,normalMap:te,displacementMap:f&&ue,emissiveMap:At,normalMapObjectSpace:te&&x.normalMapType===Fx,normalMapTangentSpace:te&&x.normalMapType===ll,metalnessMap:de,roughnessMap:Dt,anisotropy:kt,anisotropyMap:st,clearcoat:W,clearcoatMap:Nt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Vt,dispersion:V,iridescence:Q,iridescenceMap:Lt,iridescenceThicknessMap:ut,sheen:ot,sheenColorMap:gt,sheenRoughnessMap:Xt,specularMap:Ht,specularColorMap:Tt,specularIntensityMap:$t,transmission:ct,transmissionMap:Y,thicknessMap:St,gradientMap:_t,opaque:x.transparent===!1&&x.blending===ms&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:dt,alphaHash:at,combine:x.combine,mapUv:pt&&b(x.map.channel),aoMapUv:vt&&b(x.aoMap.channel),lightMapUv:G&&b(x.lightMap.channel),bumpMapUv:Ut&&b(x.bumpMap.channel),normalMapUv:te&&b(x.normalMap.channel),displacementMapUv:ue&&b(x.displacementMap.channel),emissiveMapUv:At&&b(x.emissiveMap.channel),metalnessMapUv:de&&b(x.metalnessMap.channel),roughnessMapUv:Dt&&b(x.roughnessMap.channel),anisotropyMapUv:st&&b(x.anisotropyMap.channel),clearcoatMapUv:Nt&&b(x.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&b(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&b(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&b(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&b(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&b(x.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&b(x.sheenRoughnessMap.channel),specularMapUv:Ht&&b(x.specularMap.channel),specularColorMapUv:Tt&&b(x.specularColorMap.channel),specularIntensityMapUv:$t&&b(x.specularIntensityMap.channel),transmissionMapUv:Y&&b(x.transmissionMap.channel),thicknessMapUv:St&&b(x.thicknessMap.channel),alphaMapUv:bt&&b(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(te||kt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(pt||bt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:R.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:tt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:At&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dn,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Rt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&x.extensions.multiDraw===!0||mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function g(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let M in x.defines)_.push(M),_.push(x.defines[M]);return x.isRawShaderMaterial===!1&&(y(_,x),P(_,x),_.push(n.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function y(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function P(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function S(x){let _=m[x.type],M;if(_){let E=Xi[_];M=$x.clone(E.uniforms)}else M=x.uniforms;return M}function D(x,_){let M;for(let E=0,R=h.length;E<R;E++){let L=h[E];if(L.cacheKey===_){M=L,++M.usedTimes;break}}return M===void 0&&(M=new oA(n,_,x,s),h.push(M)),M}function w(x){if(--x.usedTimes===0){let _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function F(x){l.remove(x)}function d(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:S,acquireProgram:D,releaseProgram:w,releaseShaderCache:F,programs:h,dispose:d}}function cA(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function uA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xg(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,p,m,b,v){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:p,groupOrder:m,renderOrder:u.renderOrder,z:b,group:v},n[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=p,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=b,g.group=v),t++,g}function a(u,f,p,m,b,v){let g=o(u,f,p,m,b,v);p.transmission>0?i.push(g):p.transparent===!0?r.push(g):e.push(g)}function l(u,f,p,m,b,v){let g=o(u,f,p,m,b,v);p.transmission>0?i.unshift(g):p.transparent===!0?r.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||uA),i.length>1&&i.sort(f||mg),r.length>1&&r.sort(f||mg)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function hA(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new xg,n.set(i,[o])):r>=s.length?(o=new xg,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function fA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new Ft};break;case"SpotLight":e={position:new J,direction:new J,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new J,halfWidth:new J,halfHeight:new J};break}return n[t.id]=e,e}}}function dA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var pA=0;function mA(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xA(n){let t=new fA,e=dA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);let r=new J,s=new Ue,o=new Ue;function a(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,m=0,b=0,v=0,g=0,y=0,P=0,S=0,D=0,w=0,F=0;c.sort(mA);for(let x=0,_=c.length;x<_;x++){let M=c[x],E=M.color,R=M.intensity,L=M.distance,I=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=E.r*R,u+=E.g*R,f+=E.b*R;else if(M.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(M.sh.coefficients[N],R);F++}else if(M.isDirectionalLight){let N=t.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let O=M.shadow,U=e.get(M);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=M.shadow.matrix,y++}i.directional[p]=N,p++}else if(M.isSpotLight){let N=t.get(M);N.position.setFromMatrixPosition(M.matrixWorld),N.color.copy(E).multiplyScalar(R),N.distance=L,N.coneCos=Math.cos(M.angle),N.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),N.decay=M.decay,i.spot[b]=N;let O=M.shadow;if(M.map&&(i.spotLightMap[D]=M.map,D++,O.updateMatrices(M),M.castShadow&&w++),i.spotLightMatrix[b]=O.matrix,M.castShadow){let U=e.get(M);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.spotShadow[b]=U,i.spotShadowMap[b]=I,S++}b++}else if(M.isRectAreaLight){let N=t.get(M);N.color.copy(E).multiplyScalar(R),N.halfWidth.set(M.width*.5,0,0),N.halfHeight.set(0,M.height*.5,0),i.rectArea[v]=N,v++}else if(M.isPointLight){let N=t.get(M);if(N.color.copy(M.color).multiplyScalar(M.intensity),N.distance=M.distance,N.decay=M.decay,M.castShadow){let O=M.shadow,U=e.get(M);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,U.shadowCameraNear=O.camera.near,U.shadowCameraFar=O.camera.far,i.pointShadow[m]=U,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=M.shadow.matrix,P++}i.point[m]=N,m++}else if(M.isHemisphereLight){let N=t.get(M);N.skyColor.copy(M.color).multiplyScalar(R),N.groundColor.copy(M.groundColor).multiplyScalar(R),i.hemi[g]=N,g++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let d=i.hash;(d.directionalLength!==p||d.pointLength!==m||d.spotLength!==b||d.rectAreaLength!==v||d.hemiLength!==g||d.numDirectionalShadows!==y||d.numPointShadows!==P||d.numSpotShadows!==S||d.numSpotMaps!==D||d.numLightProbes!==F)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=v,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=S+D-w,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=F,d.directionalLength=p,d.pointLength=m,d.spotLength=b,d.rectAreaLength=v,d.hemiLength=g,d.numDirectionalShadows=y,d.numPointShadows=P,d.numSpotShadows=S,d.numSpotMaps=D,d.numLightProbes=F,i.version=pA++)}function l(c,h){let u=0,f=0,p=0,m=0,b=0,v=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let P=c[g];if(P.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(v),u++}else if(P.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(P.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(v),p++}else if(P.isRectAreaLight){let S=i.rectArea[m];S.position.setFromMatrixPosition(P.matrixWorld),S.position.applyMatrix4(v),o.identity(),s.copy(P.matrixWorld),s.premultiply(v),o.extractRotation(s),S.halfWidth.set(P.width*.5,0,0),S.halfHeight.set(0,P.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(P.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(P.matrixWorld),S.position.applyMatrix4(v),f++}else if(P.isHemisphereLight){let S=i.hemi[b];S.direction.setFromMatrixPosition(P.matrixWorld),S.direction.transformDirection(v),b++}}}return{setup:a,setupView:l,state:i}}function gg(n){let t=new xA(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function gA(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new gg(n),t.set(r,[a])):s>=o.length?(a=new gg(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var _A=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vA(n,t,e){let i=new Mo,r=new Yt,s=new Yt,o=new Pe,a=new su({depthPacking:Ox}),l=new ou,c={},h=e.maxTextureSize,u={[fr]:En,[En]:fr,[Dn]:Dn},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:_A,fragmentShader:bA}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new xn(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xd;let g=this.type;this.render=function(w,F,d){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;let x=n.getRenderTarget(),_=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),E=n.state;E.setBlending(Gi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let R=g!==Hi&&this.type===Hi,L=g===Hi&&this.type!==Hi;for(let I=0,N=w.length;I<N;I++){let O=w[I],U=O.shadow;if(U===void 0){Wt("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let z=U.getFrameExtents();if(r.multiply(z),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/z.x),r.x=s.x*z.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/z.y),r.y=s.y*z.y,U.mapSize.y=s.y)),U.map===null||R===!0||L===!0){let $=this.type!==Hi?{minFilter:In,magFilter:In}:{};U.map!==null&&U.map.dispose(),U.map=new Vi(r.x,r.y,$),U.map.texture.name=O.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let X=U.getViewportCount();for(let $=0;$<X;$++){let tt=U.getViewport($);o.set(s.x*tt.x,s.y*tt.y,s.x*tt.z,s.y*tt.w),E.viewport(o),U.updateMatrices(O,$),i=U.getFrustum(),S(F,d,U.camera,O,this.type)}U.isPointLightShadow!==!0&&this.type===Hi&&y(U,d),U.needsUpdate=!1}g=this.type,v.needsUpdate=!1,n.setRenderTarget(x,_,M)};function y(w,F){let d=t.update(b);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Vi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(F,null,d,f,b,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(F,null,d,p,b,null)}function P(w,F,d,x){let _=null,M=d.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)_=M;else if(_=d.isPointLight===!0?l:a,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let E=_.uuid,R=F.uuid,L=c[E];L===void 0&&(L={},c[E]=L);let I=L[R];I===void 0&&(I=_.clone(),L[R]=I,F.addEventListener("dispose",D)),_=I}if(_.visible=F.visible,_.wireframe=F.wireframe,x===Hi?_.side=F.shadowSide!==null?F.shadowSide:F.side:_.side=F.shadowSide!==null?F.shadowSide:u[F.side],_.alphaMap=F.alphaMap,_.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,_.map=F.map,_.clipShadows=F.clipShadows,_.clippingPlanes=F.clippingPlanes,_.clipIntersection=F.clipIntersection,_.displacementMap=F.displacementMap,_.displacementScale=F.displacementScale,_.displacementBias=F.displacementBias,_.wireframeLinewidth=F.wireframeLinewidth,_.linewidth=F.linewidth,d.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let E=n.properties.get(_);E.light=d}return _}function S(w,F,d,x,_){if(w.visible===!1)return;if(w.layers.test(F.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Hi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,w.matrixWorld);let R=t.update(w),L=w.material;if(Array.isArray(L)){let I=R.groups;for(let N=0,O=I.length;N<O;N++){let U=I[N],z=L[U.materialIndex];if(z&&z.visible){let X=P(w,z,x,_);w.onBeforeShadow(n,w,F,d,R,X,U),n.renderBufferDirect(d,null,R,X,w,U),w.onAfterShadow(n,w,F,d,R,X,U)}}}else if(L.visible){let I=P(w,L,x,_);w.onBeforeShadow(n,w,F,d,R,I,null),n.renderBufferDirect(d,null,R,I,w,null),w.onAfterShadow(n,w,F,d,R,I,null)}}let E=w.children;for(let R=0,L=E.length;R<L;R++)S(E[R],F,d,x,_)}function D(w){w.target.removeEventListener("dispose",D);for(let d in c){let x=c[d],_=w.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}var yA={[gu]:_u,[bu]:wu,[vu]:Mu,[xs]:yu,[_u]:gu,[wu]:bu,[Mu]:vu,[yu]:xs};function wA(n,t){function e(){let Y=!1,St=new Pe,_t=null,bt=new Pe(0,0,0,0);return{setMask:function(dt){_t!==dt&&!Y&&(n.colorMask(dt,dt,dt,dt),_t=dt)},setLocked:function(dt){Y=dt},setClear:function(dt,at,Rt,Zt,ve){ve===!0&&(dt*=Zt,at*=Zt,Rt*=Zt),St.set(dt,at,Rt,Zt),bt.equals(St)===!1&&(n.clearColor(dt,at,Rt,Zt),bt.copy(St))},reset:function(){Y=!1,_t=null,bt.set(-1,0,0,0)}}}function i(){let Y=!1,St=!1,_t=null,bt=null,dt=null;return{setReversed:function(at){if(St!==at){let Rt=t.get("EXT_clip_control");at?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),St=at;let Zt=dt;dt=null,this.setClear(Zt)}},getReversed:function(){return St},setTest:function(at){at?K(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(at){_t!==at&&!Y&&(n.depthMask(at),_t=at)},setFunc:function(at){if(St&&(at=yA[at]),bt!==at){switch(at){case gu:n.depthFunc(n.NEVER);break;case _u:n.depthFunc(n.ALWAYS);break;case bu:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case vu:n.depthFunc(n.EQUAL);break;case yu:n.depthFunc(n.GEQUAL);break;case wu:n.depthFunc(n.GREATER);break;case Mu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=at}},setLocked:function(at){Y=at},setClear:function(at){dt!==at&&(St&&(at=1-at),n.clearDepth(at),dt=at)},reset:function(){Y=!1,_t=null,bt=null,dt=null,St=!1}}}function r(){let Y=!1,St=null,_t=null,bt=null,dt=null,at=null,Rt=null,Zt=null,ve=null;return{setTest:function(pe){Y||(pe?K(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(pe){St!==pe&&!Y&&(n.stencilMask(pe),St=pe)},setFunc:function(pe,Ni,bi){(_t!==pe||bt!==Ni||dt!==bi)&&(n.stencilFunc(pe,Ni,bi),_t=pe,bt=Ni,dt=bi)},setOp:function(pe,Ni,bi){(at!==pe||Rt!==Ni||Zt!==bi)&&(n.stencilOp(pe,Ni,bi),at=pe,Rt=Ni,Zt=bi)},setLocked:function(pe){Y=pe},setClear:function(pe){ve!==pe&&(n.clearStencil(pe),ve=pe)},reset:function(){Y=!1,St=null,_t=null,bt=null,dt=null,at=null,Rt=null,Zt=null,ve=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],m=null,b=!1,v=null,g=null,y=null,P=null,S=null,D=null,w=null,F=new Ft(0,0,0),d=0,x=!1,_=null,M=null,E=null,R=null,L=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=O>=2);let z=null,X={},$=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),it=new Pe().fromArray($),ht=new Pe().fromArray(tt);function rt(Y,St,_t,bt){let dt=new Uint8Array(4),at=n.createTexture();n.bindTexture(Y,at),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<_t;Rt++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(St+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return at}let q={};q[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(xs),Ut(!1),te(md),K(n.CULL_FACE),vt(Gi);function K(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function ft(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function lt(Y,St){return u[Y]!==St?(n.bindFramebuffer(Y,St),u[Y]=St,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=St),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=St),!0):!1}function mt(Y,St){let _t=p,bt=!1;if(Y){_t=f.get(St),_t===void 0&&(_t=[],f.set(St,_t));let dt=Y.textures;if(_t.length!==dt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Rt=dt.length;at<Rt;at++)_t[at]=n.COLOR_ATTACHMENT0+at;_t.length=dt.length,bt=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,bt=!0);bt&&n.drawBuffers(_t)}function pt(Y){return m!==Y?(n.useProgram(Y),m=Y,!0):!1}let Bt={[Fr]:n.FUNC_ADD,[lx]:n.FUNC_SUBTRACT,[cx]:n.FUNC_REVERSE_SUBTRACT};Bt[ux]=n.MIN,Bt[hx]=n.MAX;let wt={[fx]:n.ZERO,[dx]:n.ONE,[px]:n.SRC_COLOR,[Wc]:n.SRC_ALPHA,[vx]:n.SRC_ALPHA_SATURATE,[_x]:n.DST_COLOR,[xx]:n.DST_ALPHA,[mx]:n.ONE_MINUS_SRC_COLOR,[Xc]:n.ONE_MINUS_SRC_ALPHA,[bx]:n.ONE_MINUS_DST_COLOR,[gx]:n.ONE_MINUS_DST_ALPHA,[yx]:n.CONSTANT_COLOR,[wx]:n.ONE_MINUS_CONSTANT_COLOR,[Mx]:n.CONSTANT_ALPHA,[Sx]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(Y,St,_t,bt,dt,at,Rt,Zt,ve,pe){if(Y===Gi){b===!0&&(ft(n.BLEND),b=!1);return}if(b===!1&&(K(n.BLEND),b=!0),Y!==ax){if(Y!==v||pe!==x){if((g!==Fr||S!==Fr)&&(n.blendEquation(n.FUNC_ADD),g=Fr,S=Fr),pe)switch(Y){case ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gd:n.blendFunc(n.ONE,n.ONE);break;case _d:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:re("WebGLState: Invalid blending: ",Y);break}else switch(Y){case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _d:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",Y);break}y=null,P=null,D=null,w=null,F.set(0,0,0),d=0,v=Y,x=pe}return}dt=dt||St,at=at||_t,Rt=Rt||bt,(St!==g||dt!==S)&&(n.blendEquationSeparate(Bt[St],Bt[dt]),g=St,S=dt),(_t!==y||bt!==P||at!==D||Rt!==w)&&(n.blendFuncSeparate(wt[_t],wt[bt],wt[at],wt[Rt]),y=_t,P=bt,D=at,w=Rt),(Zt.equals(F)===!1||ve!==d)&&(n.blendColor(Zt.r,Zt.g,Zt.b,ve),F.copy(Zt),d=ve),v=Y,x=!1}function G(Y,St){Y.side===Dn?ft(n.CULL_FACE):K(n.CULL_FACE);let _t=Y.side===En;St&&(_t=!_t),Ut(_t),Y.blending===ms&&Y.transparent===!1?vt(Gi):vt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let bt=Y.stencilWrite;a.setTest(bt),bt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),At(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(Y){_!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),_=Y)}function te(Y){Y!==rx?(K(n.CULL_FACE),Y!==M&&(Y===md?n.cullFace(n.BACK):Y===sx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),M=Y}function ue(Y){Y!==E&&(N&&n.lineWidth(Y),E=Y)}function At(Y,St,_t){Y?(K(n.POLYGON_OFFSET_FILL),(R!==St||L!==_t)&&(n.polygonOffset(St,_t),R=St,L=_t)):ft(n.POLYGON_OFFSET_FILL)}function de(Y){Y?K(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Dt(Y){Y===void 0&&(Y=n.TEXTURE0+I-1),z!==Y&&(n.activeTexture(Y),z=Y)}function kt(Y,St,_t){_t===void 0&&(z===null?_t=n.TEXTURE0+I-1:_t=z);let bt=X[_t];bt===void 0&&(bt={type:void 0,texture:void 0},X[_t]=bt),(bt.type!==Y||bt.texture!==St)&&(z!==_t&&(n.activeTexture(_t),z=_t),n.bindTexture(Y,St||q[Y]),bt.type=Y,bt.texture=St)}function W(){let Y=X[z];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function V(){try{n.compressedTexImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function ot(){try{n.texSubImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function ct(){try{n.texSubImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function Mt(){try{n.texStorage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function Vt(){try{n.texStorage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function Lt(){try{n.texImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function ut(){try{n.texImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function gt(Y){it.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),it.copy(Y))}function Xt(Y){ht.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),ht.copy(Y))}function Ht(Y,St){let _t=c.get(St);_t===void 0&&(_t=new WeakMap,c.set(St,_t));let bt=_t.get(Y);bt===void 0&&(bt=n.getUniformBlockIndex(St,Y.name),_t.set(Y,bt))}function Tt(Y,St){let bt=c.get(St).get(Y);l.get(St)!==bt&&(n.uniformBlockBinding(St,bt,Y.__bindingPointIndex),l.set(St,bt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,X={},u={},f=new WeakMap,p=[],m=null,b=!1,v=null,g=null,y=null,P=null,S=null,D=null,w=null,F=new Ft(0,0,0),d=0,x=!1,_=null,M=null,E=null,R=null,L=null,it.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:ft,bindFramebuffer:lt,drawBuffers:mt,useProgram:pt,setBlending:vt,setMaterial:G,setFlipSided:Ut,setCullFace:te,setLineWidth:ue,setPolygonOffset:At,setScissorTest:de,activeTexture:Dt,bindTexture:kt,unbindTexture:W,compressedTexImage2D:V,compressedTexImage3D:Q,texImage2D:Lt,texImage3D:ut,updateUBOMapping:Ht,uniformBlockBinding:Tt,texStorage2D:Mt,texStorage3D:Vt,texSubImage2D:ot,texSubImage3D:ct,compressedTexSubImage2D:st,compressedTexSubImage3D:Nt,scissor:gt,viewport:Xt,reset:$t}}function MA(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(W,V){return p?new OffscreenCanvas(W,V):Da("canvas")}function b(W,V,Q){let ot=1,ct=kt(W);if((ct.width>Q||ct.height>Q)&&(ot=Q/Math.max(ct.width,ct.height)),ot<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let st=Math.floor(ot*ct.width),Nt=Math.floor(ot*ct.height);u===void 0&&(u=m(st,Nt));let Mt=V?m(st,Nt):u;return Mt.width=st,Mt.height=Nt,Mt.getContext("2d").drawImage(W,0,0,st,Nt),Wt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+st+"x"+Nt+")."),Mt}else return"data"in W&&Wt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),W;return W}function v(W){return W.generateMipmaps}function g(W){n.generateMipmap(W)}function y(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(W,V,Q,ot,ct=!1){if(W!==null){if(n[W]!==void 0)return n[W];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let st=V;if(V===n.RED&&(Q===n.FLOAT&&(st=n.R32F),Q===n.HALF_FLOAT&&(st=n.R16F),Q===n.UNSIGNED_BYTE&&(st=n.R8)),V===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(st=n.R8UI),Q===n.UNSIGNED_SHORT&&(st=n.R16UI),Q===n.UNSIGNED_INT&&(st=n.R32UI),Q===n.BYTE&&(st=n.R8I),Q===n.SHORT&&(st=n.R16I),Q===n.INT&&(st=n.R32I)),V===n.RG&&(Q===n.FLOAT&&(st=n.RG32F),Q===n.HALF_FLOAT&&(st=n.RG16F),Q===n.UNSIGNED_BYTE&&(st=n.RG8)),V===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(st=n.RG8UI),Q===n.UNSIGNED_SHORT&&(st=n.RG16UI),Q===n.UNSIGNED_INT&&(st=n.RG32UI),Q===n.BYTE&&(st=n.RG8I),Q===n.SHORT&&(st=n.RG16I),Q===n.INT&&(st=n.RG32I)),V===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(st=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(st=n.RGB16UI),Q===n.UNSIGNED_INT&&(st=n.RGB32UI),Q===n.BYTE&&(st=n.RGB8I),Q===n.SHORT&&(st=n.RGB16I),Q===n.INT&&(st=n.RGB32I)),V===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),Q===n.UNSIGNED_INT&&(st=n.RGBA32UI),Q===n.BYTE&&(st=n.RGBA8I),Q===n.SHORT&&(st=n.RGBA16I),Q===n.INT&&(st=n.RGBA32I)),V===n.RGB&&(Q===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),V===n.RGBA){let Nt=ct?Pa:le.getTransfer(ot);Q===n.FLOAT&&(st=n.RGBA32F),Q===n.HALF_FLOAT&&(st=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(st=Nt===fe?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function S(W,V){let Q;return W?V===null||V===Wr||V===Ao?Q=n.DEPTH24_STENCIL8:V===Wi?Q=n.DEPTH32F_STENCIL8:V===To&&(Q=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):V===null||V===Wr||V===Ao?Q=n.DEPTH_COMPONENT24:V===Wi?Q=n.DEPTH_COMPONENT32F:V===To&&(Q=n.DEPTH_COMPONENT16),Q}function D(W,V){return v(W)===!0||W.isFramebufferTexture&&W.minFilter!==In&&W.minFilter!==$n?Math.log2(Math.max(V.width,V.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?V.mipmaps.length:1}function w(W){let V=W.target;V.removeEventListener("dispose",w),d(V),V.isVideoTexture&&h.delete(V)}function F(W){let V=W.target;V.removeEventListener("dispose",F),_(V)}function d(W){let V=i.get(W);if(V.__webglInit===void 0)return;let Q=W.source,ot=f.get(Q);if(ot){let ct=ot[V.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&x(W),Object.keys(ot).length===0&&f.delete(Q)}i.remove(W)}function x(W){let V=i.get(W);n.deleteTexture(V.__webglTexture);let Q=W.source,ot=f.get(Q);delete ot[V.__cacheKey],o.memory.textures--}function _(W){let V=i.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),i.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(V.__webglFramebuffer[ot]))for(let ct=0;ct<V.__webglFramebuffer[ot].length;ct++)n.deleteFramebuffer(V.__webglFramebuffer[ot][ct]);else n.deleteFramebuffer(V.__webglFramebuffer[ot]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[ot])}else{if(Array.isArray(V.__webglFramebuffer))for(let ot=0;ot<V.__webglFramebuffer.length;ot++)n.deleteFramebuffer(V.__webglFramebuffer[ot]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let ot=0;ot<V.__webglColorRenderbuffer.length;ot++)V.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[ot]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let Q=W.textures;for(let ot=0,ct=Q.length;ot<ct;ot++){let st=i.get(Q[ot]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(Q[ot])}i.remove(W)}let M=0;function E(){M=0}function R(){let W=M;return W>=r.maxTextures&&Wt("WebGLTextures: Trying to use "+W+" texture units while this GPU supports only "+r.maxTextures),M+=1,W}function L(W){let V=[];return V.push(W.wrapS),V.push(W.wrapT),V.push(W.wrapR||0),V.push(W.magFilter),V.push(W.minFilter),V.push(W.anisotropy),V.push(W.internalFormat),V.push(W.format),V.push(W.type),V.push(W.generateMipmaps),V.push(W.premultiplyAlpha),V.push(W.flipY),V.push(W.unpackAlignment),V.push(W.colorSpace),V.join()}function I(W,V){let Q=i.get(W);if(W.isVideoTexture&&de(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&Q.__version!==W.version){let ot=W.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{q(Q,W,V);return}}else W.isExternalTexture&&(Q.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+V)}function N(W,V){let Q=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&Q.__version!==W.version){q(Q,W,V);return}else W.isExternalTexture&&(Q.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+V)}function O(W,V){let Q=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&Q.__version!==W.version){q(Q,W,V);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+V)}function U(W,V){let Q=i.get(W);if(W.version>0&&Q.__version!==W.version){K(Q,W,V);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+V)}let z={[qc]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[Yc]:n.MIRRORED_REPEAT},X={[In]:n.NEAREST,[Nx]:n.NEAREST_MIPMAP_NEAREST,[il]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[Tu]:n.LINEAR_MIPMAP_NEAREST,[Gr]:n.LINEAR_MIPMAP_LINEAR},$={[Bx]:n.NEVER,[Wx]:n.ALWAYS,[kx]:n.LESS,[Cd]:n.LEQUAL,[Vx]:n.EQUAL,[Gx]:n.GEQUAL,[zx]:n.GREATER,[Hx]:n.NOTEQUAL};function tt(W,V){if(V.type===Wi&&t.has("OES_texture_float_linear")===!1&&(V.magFilter===$n||V.magFilter===Tu||V.magFilter===il||V.magFilter===Gr||V.minFilter===$n||V.minFilter===Tu||V.minFilter===il||V.minFilter===Gr)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(W,n.TEXTURE_WRAP_S,z[V.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,z[V.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,z[V.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,X[V.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,X[V.minFilter]),V.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,$[V.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(V.magFilter===In||V.minFilter!==il&&V.minFilter!==Gr||V.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(V.anisotropy>1||i.get(V).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(W,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(V.anisotropy,r.getMaxAnisotropy())),i.get(V).__currentAnisotropy=V.anisotropy}}}function it(W,V){let Q=!1;W.__webglInit===void 0&&(W.__webglInit=!0,V.addEventListener("dispose",w));let ot=V.source,ct=f.get(ot);ct===void 0&&(ct={},f.set(ot,ct));let st=L(V);if(st!==W.__cacheKey){ct[st]===void 0&&(ct[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ct[st].usedTimes++;let Nt=ct[W.__cacheKey];Nt!==void 0&&(ct[W.__cacheKey].usedTimes--,Nt.usedTimes===0&&x(V)),W.__cacheKey=st,W.__webglTexture=ct[st].texture}return Q}function ht(W,V,Q){return Math.floor(Math.floor(W/Q)/V)}function rt(W,V,Q,ot){let st=W.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,V.width,V.height,Q,ot,V.data);else{st.sort((ut,gt)=>ut.start-gt.start);let Nt=0;for(let ut=1;ut<st.length;ut++){let gt=st[Nt],Xt=st[ut],Ht=gt.start+gt.count,Tt=ht(Xt.start,V.width,4),$t=ht(gt.start,V.width,4);Xt.start<=Ht+1&&Tt===$t&&ht(Xt.start+Xt.count-1,V.width,4)===Tt?gt.count=Math.max(gt.count,Xt.start+Xt.count-gt.start):(++Nt,st[Nt]=Xt)}st.length=Nt+1;let Mt=n.getParameter(n.UNPACK_ROW_LENGTH),Vt=n.getParameter(n.UNPACK_SKIP_PIXELS),Lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,V.width);for(let ut=0,gt=st.length;ut<gt;ut++){let Xt=st[ut],Ht=Math.floor(Xt.start/4),Tt=Math.ceil(Xt.count/4),$t=Ht%V.width,Y=Math.floor(Ht/V.width),St=Tt,_t=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(n.TEXTURE_2D,0,$t,Y,St,_t,Q,ot,V.data)}W.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function q(W,V,Q){let ot=n.TEXTURE_2D;(V.isDataArrayTexture||V.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),V.isData3DTexture&&(ot=n.TEXTURE_3D);let ct=it(W,V),st=V.source;e.bindTexture(ot,W.__webglTexture,n.TEXTURE0+Q);let Nt=i.get(st);if(st.version!==Nt.__version||ct===!0){e.activeTexture(n.TEXTURE0+Q);let Mt=le.getPrimaries(le.workingColorSpace),Vt=V.colorSpace===mr?null:le.getPrimaries(V.colorSpace),Lt=V.colorSpace===mr||Mt===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,V.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,V.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ut=b(V.image,!1,r.maxTextureSize);ut=Dt(V,ut);let gt=s.convert(V.format,V.colorSpace),Xt=s.convert(V.type),Ht=P(V.internalFormat,gt,Xt,V.colorSpace,V.isVideoTexture);tt(ot,V);let Tt,$t=V.mipmaps,Y=V.isVideoTexture!==!0,St=Nt.__version===void 0||ct===!0,_t=st.dataReady,bt=D(V,ut);if(V.isDepthTexture)Ht=S(V.format===Co,V.type),St&&(Y?e.texStorage2D(n.TEXTURE_2D,1,Ht,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Ht,ut.width,ut.height,0,gt,Xt,null));else if(V.isDataTexture)if($t.length>0){Y&&St&&e.texStorage2D(n.TEXTURE_2D,bt,Ht,$t[0].width,$t[0].height);for(let dt=0,at=$t.length;dt<at;dt++)Tt=$t[dt],Y?_t&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Tt.width,Tt.height,gt,Xt,Tt.data):e.texImage2D(n.TEXTURE_2D,dt,Ht,Tt.width,Tt.height,0,gt,Xt,Tt.data);V.generateMipmaps=!1}else Y?(St&&e.texStorage2D(n.TEXTURE_2D,bt,Ht,ut.width,ut.height),_t&&rt(V,ut,gt,Xt)):e.texImage2D(n.TEXTURE_2D,0,Ht,ut.width,ut.height,0,gt,Xt,ut.data);else if(V.isCompressedTexture)if(V.isCompressedArrayTexture){Y&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Ht,$t[0].width,$t[0].height,ut.depth);for(let dt=0,at=$t.length;dt<at;dt++)if(Tt=$t[dt],V.format!==li)if(gt!==null)if(Y){if(_t)if(V.layerUpdates.size>0){let Rt=Fd(Tt.width,Tt.height,V.format,V.type);for(let Zt of V.layerUpdates){let ve=Tt.data.subarray(Zt*Rt/Tt.data.BYTES_PER_ELEMENT,(Zt+1)*Rt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,Zt,Tt.width,Tt.height,1,gt,ve)}V.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Tt.width,Tt.height,ut.depth,gt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,Ht,Tt.width,Tt.height,ut.depth,0,Tt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Tt.width,Tt.height,ut.depth,gt,Xt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,Ht,Tt.width,Tt.height,ut.depth,0,gt,Xt,Tt.data)}else{Y&&St&&e.texStorage2D(n.TEXTURE_2D,bt,Ht,$t[0].width,$t[0].height);for(let dt=0,at=$t.length;dt<at;dt++)Tt=$t[dt],V.format!==li?gt!==null?Y?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,Tt.width,Tt.height,gt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,Ht,Tt.width,Tt.height,0,Tt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?_t&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Tt.width,Tt.height,gt,Xt,Tt.data):e.texImage2D(n.TEXTURE_2D,dt,Ht,Tt.width,Tt.height,0,gt,Xt,Tt.data)}else if(V.isDataArrayTexture)if(Y){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Ht,ut.width,ut.height,ut.depth),_t)if(V.layerUpdates.size>0){let dt=Fd(ut.width,ut.height,V.format,V.type);for(let at of V.layerUpdates){let Rt=ut.data.subarray(at*dt/ut.data.BYTES_PER_ELEMENT,(at+1)*dt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,ut.width,ut.height,1,gt,Xt,Rt)}V.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,gt,Xt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,ut.width,ut.height,ut.depth,0,gt,Xt,ut.data);else if(V.isData3DTexture)Y?(St&&e.texStorage3D(n.TEXTURE_3D,bt,Ht,ut.width,ut.height,ut.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,gt,Xt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,ut.width,ut.height,ut.depth,0,gt,Xt,ut.data);else if(V.isFramebufferTexture){if(St)if(Y)e.texStorage2D(n.TEXTURE_2D,bt,Ht,ut.width,ut.height);else{let dt=ut.width,at=ut.height;for(let Rt=0;Rt<bt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Ht,dt,at,0,gt,Xt,null),dt>>=1,at>>=1}}else if($t.length>0){if(Y&&St){let dt=kt($t[0]);e.texStorage2D(n.TEXTURE_2D,bt,Ht,dt.width,dt.height)}for(let dt=0,at=$t.length;dt<at;dt++)Tt=$t[dt],Y?_t&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,gt,Xt,Tt):e.texImage2D(n.TEXTURE_2D,dt,Ht,gt,Xt,Tt);V.generateMipmaps=!1}else if(Y){if(St){let dt=kt(ut);e.texStorage2D(n.TEXTURE_2D,bt,Ht,dt.width,dt.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Xt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Ht,gt,Xt,ut);v(V)&&g(ot),Nt.__version=st.version,V.onUpdate&&V.onUpdate(V)}W.__version=V.version}function K(W,V,Q){if(V.image.length!==6)return;let ot=it(W,V),ct=V.source;e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+Q);let st=i.get(ct);if(ct.version!==st.__version||ot===!0){e.activeTexture(n.TEXTURE0+Q);let Nt=le.getPrimaries(le.workingColorSpace),Mt=V.colorSpace===mr?null:le.getPrimaries(V.colorSpace),Vt=V.colorSpace===mr||Nt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,V.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,V.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Lt=V.isCompressedTexture||V.image[0].isCompressedTexture,ut=V.image[0]&&V.image[0].isDataTexture,gt=[];for(let at=0;at<6;at++)!Lt&&!ut?gt[at]=b(V.image[at],!0,r.maxCubemapSize):gt[at]=ut?V.image[at].image:V.image[at],gt[at]=Dt(V,gt[at]);let Xt=gt[0],Ht=s.convert(V.format,V.colorSpace),Tt=s.convert(V.type),$t=P(V.internalFormat,Ht,Tt,V.colorSpace),Y=V.isVideoTexture!==!0,St=st.__version===void 0||ot===!0,_t=ct.dataReady,bt=D(V,Xt);tt(n.TEXTURE_CUBE_MAP,V);let dt;if(Lt){Y&&St&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,$t,Xt.width,Xt.height);for(let at=0;at<6;at++){dt=gt[at].mipmaps;for(let Rt=0;Rt<dt.length;Rt++){let Zt=dt[Rt];V.format!==li?Ht!==null?Y?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,0,0,Zt.width,Zt.height,Ht,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,$t,Zt.width,Zt.height,0,Zt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,0,0,Zt.width,Zt.height,Ht,Tt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,$t,Zt.width,Zt.height,0,Ht,Tt,Zt.data)}}}else{if(dt=V.mipmaps,Y&&St){dt.length>0&&bt++;let at=kt(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,$t,at.width,at.height)}for(let at=0;at<6;at++)if(ut){Y?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,gt[at].width,gt[at].height,Ht,Tt,gt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,$t,gt[at].width,gt[at].height,0,Ht,Tt,gt[at].data);for(let Rt=0;Rt<dt.length;Rt++){let ve=dt[Rt].image[at].image;Y?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,0,0,ve.width,ve.height,Ht,Tt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,$t,ve.width,ve.height,0,Ht,Tt,ve.data)}}else{Y?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ht,Tt,gt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,$t,Ht,Tt,gt[at]);for(let Rt=0;Rt<dt.length;Rt++){let Zt=dt[Rt];Y?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,0,0,Ht,Tt,Zt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,$t,Ht,Tt,Zt.image[at])}}}v(V)&&g(n.TEXTURE_CUBE_MAP),st.__version=ct.version,V.onUpdate&&V.onUpdate(V)}W.__version=V.version}function ft(W,V,Q,ot,ct,st){let Nt=s.convert(Q.format,Q.colorSpace),Mt=s.convert(Q.type),Vt=P(Q.internalFormat,Nt,Mt,Q.colorSpace),Lt=i.get(V),ut=i.get(Q);if(ut.__renderTarget=V,!Lt.__hasExternalTextures){let gt=Math.max(1,V.width>>st),Xt=Math.max(1,V.height>>st);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,st,Vt,gt,Xt,V.depth,0,Nt,Mt,null):e.texImage2D(ct,st,Vt,gt,Xt,0,Nt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,W),At(V)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,ct,ut.__webglTexture,0,ue(V)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,ct,ut.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(W,V,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,W),V.depthBuffer){let ot=V.depthTexture,ct=ot&&ot.isDepthTexture?ot.type:null,st=S(V.stencilBuffer,ct),Nt=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=ue(V);At(V)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,st,V.width,V.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,st,V.width,V.height):n.renderbufferStorage(n.RENDERBUFFER,st,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,W)}else{let ot=V.textures;for(let ct=0;ct<ot.length;ct++){let st=ot[ct],Nt=s.convert(st.format,st.colorSpace),Mt=s.convert(st.type),Vt=P(st.internalFormat,Nt,Mt,st.colorSpace),Lt=ue(V);Q&&At(V)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Vt,V.width,V.height):At(V)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,Vt,V.width,V.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,V.width,V.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(W,V){if(V&&V.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,W),!(V.depthTexture&&V.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=i.get(V.depthTexture);ot.__renderTarget=V,(!ot.__webglTexture||V.depthTexture.image.width!==V.width||V.depthTexture.image.height!==V.height)&&(V.depthTexture.image.width=V.width,V.depthTexture.image.height=V.height,V.depthTexture.needsUpdate=!0),I(V.depthTexture,0);let ct=ot.__webglTexture,st=ue(V);if(V.depthTexture.format===go)At(V)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(V.depthTexture.format===Co)At(V)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function pt(W){let V=i.get(W),Q=W.isWebGLCubeRenderTarget===!0;if(V.__boundDepthTexture!==W.depthTexture){let ot=W.depthTexture;if(V.__depthDisposeCallback&&V.__depthDisposeCallback(),ot){let ct=()=>{delete V.__boundDepthTexture,delete V.__depthDisposeCallback,ot.removeEventListener("dispose",ct)};ot.addEventListener("dispose",ct),V.__depthDisposeCallback=ct}V.__boundDepthTexture=ot}if(W.depthTexture&&!V.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let ot=W.texture.mipmaps;ot&&ot.length>0?mt(V.__webglFramebuffer[0],W):mt(V.__webglFramebuffer,W)}else if(Q){V.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer[ot]),V.__webglDepthbuffer[ot]===void 0)V.__webglDepthbuffer[ot]=n.createRenderbuffer(),lt(V.__webglDepthbuffer[ot],W,!1);else{let ct=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=V.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,st)}}else{let ot=W.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),V.__webglDepthbuffer===void 0)V.__webglDepthbuffer=n.createRenderbuffer(),lt(V.__webglDepthbuffer,W,!1);else{let ct=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=V.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,st)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(W,V,Q){let ot=i.get(W);V!==void 0&&ft(ot.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&pt(W)}function wt(W){let V=W.texture,Q=i.get(W),ot=i.get(V);W.addEventListener("dispose",F);let ct=W.textures,st=W.isWebGLCubeRenderTarget===!0,Nt=ct.length>1;if(Nt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=V.version,o.memory.textures++),st){Q.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(V.mipmaps&&V.mipmaps.length>0){Q.__webglFramebuffer[Mt]=[];for(let Vt=0;Vt<V.mipmaps.length;Vt++)Q.__webglFramebuffer[Mt][Vt]=n.createFramebuffer()}else Q.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(V.mipmaps&&V.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Mt=0;Mt<V.mipmaps.length;Mt++)Q.__webglFramebuffer[Mt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let Mt=0,Vt=ct.length;Mt<Vt;Mt++){let Lt=i.get(ct[Mt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(W.samples>0&&At(W)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ct.length;Mt++){let Vt=ct[Mt];Q.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[Mt]);let Lt=s.convert(Vt.format,Vt.colorSpace),ut=s.convert(Vt.type),gt=P(Vt.internalFormat,Lt,ut,Vt.colorSpace,W.isXRRenderTarget===!0),Xt=ue(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,gt,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(Q.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),tt(n.TEXTURE_CUBE_MAP,V);for(let Mt=0;Mt<6;Mt++)if(V.mipmaps&&V.mipmaps.length>0)for(let Vt=0;Vt<V.mipmaps.length;Vt++)ft(Q.__webglFramebuffer[Mt][Vt],W,V,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Vt);else ft(Q.__webglFramebuffer[Mt],W,V,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);v(V)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Mt=0,Vt=ct.length;Mt<Vt;Mt++){let Lt=ct[Mt],ut=i.get(Lt),gt=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(gt=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,ut.__webglTexture),tt(gt,Lt),ft(Q.__webglFramebuffer,W,Lt,n.COLOR_ATTACHMENT0+Mt,gt,0),v(Lt)&&g(gt)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Mt=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ot.__webglTexture),tt(Mt,V),V.mipmaps&&V.mipmaps.length>0)for(let Vt=0;Vt<V.mipmaps.length;Vt++)ft(Q.__webglFramebuffer[Vt],W,V,n.COLOR_ATTACHMENT0,Mt,Vt);else ft(Q.__webglFramebuffer,W,V,n.COLOR_ATTACHMENT0,Mt,0);v(V)&&g(Mt),e.unbindTexture()}W.depthBuffer&&pt(W)}function vt(W){let V=W.textures;for(let Q=0,ot=V.length;Q<ot;Q++){let ct=V[Q];if(v(ct)){let st=y(W),Nt=i.get(ct).__webglTexture;e.bindTexture(st,Nt),g(st),e.unbindTexture()}}}let G=[],Ut=[];function te(W){if(W.samples>0){if(At(W)===!1){let V=W.textures,Q=W.width,ot=W.height,ct=n.COLOR_BUFFER_BIT,st=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(W),Mt=V.length>1;if(Mt)for(let Lt=0;Lt<V.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Vt=W.texture.mipmaps;Vt&&Vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Lt=0;Lt<V.length;Lt++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Lt]);let ut=i.get(V[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,Q,ot,0,0,Q,ot,ct,n.NEAREST),l===!0&&(G.length=0,Ut.length=0,G.push(n.COLOR_ATTACHMENT0+Lt),W.depthBuffer&&W.resolveDepthBuffer===!1&&(G.push(st),Ut.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ut)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let Lt=0;Lt<V.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Lt]);let ut=i.get(V[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.resolveDepthBuffer===!1&&l){let V=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[V])}}}function ue(W){return Math.min(r.maxSamples,W.samples)}function At(W){let V=i.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&V.__useRenderToTexture!==!1}function de(W){let V=o.render.frame;h.get(W)!==V&&(h.set(W,V),W.update())}function Dt(W,V){let Q=W.colorSpace,ot=W.format,ct=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||Q!==gs&&Q!==mr&&(le.getTransfer(Q)===fe?(ot!==li||ct!==Ri)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",Q)),V}function kt(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=E,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=O,this.setTextureCube=U,this.rebindTextures=Bt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=At}function SA(n,t){function e(i,r=mr){let s,o=le.getTransfer(r);if(i===Ri)return n.UNSIGNED_BYTE;if(i===Cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Md)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yd)return n.BYTE;if(i===wd)return n.SHORT;if(i===To)return n.UNSIGNED_SHORT;if(i===Au)return n.INT;if(i===Wr)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===Ts)return n.HALF_FLOAT;if(i===Ed)return n.ALPHA;if(i===Td)return n.RGB;if(i===li)return n.RGBA;if(i===go)return n.DEPTH_COMPONENT;if(i===Co)return n.DEPTH_STENCIL;if(i===Ad)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===Iu)return n.RG;if(i===Du)return n.RG_INTEGER;if(i===Lu)return n.RGBA_INTEGER;if(i===rl||i===sl||i===ol||i===al)if(o===fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nu||i===Uu||i===Ou||i===Fu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ou)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bu||i===ku||i===Vu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bu||i===ku)return o===fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zu||i===Hu||i===Gu||i===Wu||i===Xu||i===qu||i===Yu||i===$u||i===Zu||i===ju||i===Ku||i===Ju||i===Qu||i===th)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$u)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ju)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ku)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ju)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qu)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===nh||i===ih)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===eh)return o===fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rh||i===sh||i===oh||i===ah)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===rh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ah)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var EA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ai({vertexShader:EA,fragmentShader:TA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xn(new ws(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jd=class extends ki{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,b=typeof XRWebGLBinding<"u",v=new Zd,g={},y=e.getContextAttributes(),P=null,S=null,D=[],w=[],F=new Yt,d=null,x=new rn;x.viewport=new Pe;let _=new rn;_.viewport=new Pe;let M=[x,_],E=new xu,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=D[q];return K===void 0&&(K=new wo,D[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=D[q];return K===void 0&&(K=new wo,D[q]=K),K.getGripSpace()},this.getHand=function(q){let K=D[q];return K===void 0&&(K=new wo,D[q]=K),K.getHandSpace()};function I(q){let K=w.indexOf(q.inputSource);if(K===-1)return;let ft=D[K];ft!==void 0&&(ft.update(q.inputSource,q.frame,c||o),ft.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",O);for(let q=0;q<D.length;q++){let K=w[q];K!==null&&(w[q]=null,D[q].disconnect(K))}R=null,L=null,v.reset();for(let q in g)delete g[q];t.setRenderTarget(P),p=null,f=null,u=null,r=null,S=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(d),t.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(P=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",N),r.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),d=t.getPixelRatio(),t.getSize(F),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,lt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=y.stencil?Co:go,lt=y.stencil?Ao:Wr);let pt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(pt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Vi(f.textureWidth,f.textureHeight,{format:li,type:Ri,depthTexture:new za(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ft={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,ft),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Vi(p.framebufferWidth,p.framebufferHeight,{format:li,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),rt.setContext(r),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(q){for(let K=0;K<q.removed.length;K++){let ft=q.removed[K],lt=w.indexOf(ft);lt>=0&&(w[lt]=null,D[lt].disconnect(ft))}for(let K=0;K<q.added.length;K++){let ft=q.added[K],lt=w.indexOf(ft);if(lt===-1){for(let pt=0;pt<D.length;pt++)if(pt>=w.length){w.push(ft),lt=pt;break}else if(w[pt]===null){w[pt]=ft,lt=pt;break}if(lt===-1)break}let mt=D[lt];mt&&mt.connect(ft)}}let U=new J,z=new J;function X(q,K,ft){U.setFromMatrixPosition(K.matrixWorld),z.setFromMatrixPosition(ft.matrixWorld);let lt=U.distanceTo(z),mt=K.projectionMatrix.elements,pt=ft.projectionMatrix.elements,Bt=mt[14]/(mt[10]-1),wt=mt[14]/(mt[10]+1),vt=(mt[9]+1)/mt[5],G=(mt[9]-1)/mt[5],Ut=(mt[8]-1)/mt[0],te=(pt[8]+1)/pt[0],ue=Bt*Ut,At=Bt*te,de=lt/(-Ut+te),Dt=de*-Ut;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Dt),q.translateZ(de),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),mt[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let kt=Bt+de,W=wt+de,V=ue-Dt,Q=At+(lt-Dt),ot=vt*wt/W*kt,ct=G*wt/W*kt;q.projectionMatrix.makePerspective(V,Q,ot,ct,kt,W),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function $(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let K=q.near,ft=q.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),E.near=_.near=x.near=K,E.far=_.far=x.far=ft,(R!==E.near||L!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,L=E.far),E.layers.mask=q.layers.mask|6,x.layers.mask=E.layers.mask&3,_.layers.mask=E.layers.mask&5;let lt=q.parent,mt=E.cameras;$(E,lt);for(let pt=0;pt<mt.length;pt++)$(mt[pt],lt);mt.length===2?X(E,x,_):E.projectionMatrix.copy(x.projectionMatrix),tt(q,E,lt)};function tt(q,K,ft){ft===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(ft.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=_s*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)},this.getCameraTexture=function(q){return g[q]};let it=null;function ht(q,K){if(h=K.getViewerPose(c||o),m=K,h!==null){let ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let lt=!1;ft.length!==E.cameras.length&&(E.cameras.length=0,lt=!0);for(let wt=0;wt<ft.length;wt++){let vt=ft[wt],G=null;if(p!==null)G=p.getViewport(vt);else{let te=u.getViewSubImage(f,vt);G=te.viewport,wt===0&&(t.setRenderTargetTextures(S,te.colorTexture,te.depthStencilTexture),t.setRenderTarget(S))}let Ut=M[wt];Ut===void 0&&(Ut=new rn,Ut.layers.enable(wt),Ut.viewport=new Pe,M[wt]=Ut),Ut.matrix.fromArray(vt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(vt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(G.x,G.y,G.width,G.height),wt===0&&(E.matrix.copy(Ut.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),lt===!0&&E.cameras.push(Ut)}let mt=r.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let wt=u.getDepthInformation(ft[0]);wt&&wt.isValid&&wt.texture&&v.init(wt,r.renderState)}if(mt&&mt.includes("camera-access")&&b){t.state.unbindTexture(),u=i.getBinding();for(let wt=0;wt<ft.length;wt++){let vt=ft[wt].camera;if(vt){let G=g[vt];G||(G=new Ha,g[vt]=G);let Ut=u.getCameraImage(vt);G.sourceTexture=Ut}}}}for(let ft=0;ft<D.length;ft++){let lt=w[ft],mt=D[ft];lt!==null&&mt!==void 0&&mt.update(lt,K,c||o)}it&&it(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let rt=new _g;rt.setAnimationLoop(ht),this.setAnimationLoop=function(q){it=q},this.dispose=function(){}}},Rs=new oi,AA=new Ue;function CA(n,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Nd(n)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function r(v,g,y,P,S){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(v,g):g.isMeshToonMaterial?(s(v,g),u(v,g)):g.isMeshPhongMaterial?(s(v,g),h(v,g)):g.isMeshStandardMaterial?(s(v,g),f(v,g),g.isMeshPhysicalMaterial&&p(v,g,S)):g.isMeshMatcapMaterial?(s(v,g),m(v,g)):g.isMeshDepthMaterial?s(v,g):g.isMeshDistanceMaterial?(s(v,g),b(v,g)):g.isMeshNormalMaterial?s(v,g):g.isLineBasicMaterial?(o(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?l(v,g,y,P):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===En&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===En&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let y=t.get(g),P=y.envMap,S=y.envMapRotation;P&&(v.envMap.value=P,Rs.copy(S),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),v.envMapRotation.value.setFromMatrix4(AA.makeRotationFromEuler(Rs)),v.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function o(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,y,P){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*y,v.scale.value=P*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function u(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function p(v,g,y){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function b(v,g){let y=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function RA(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,P){let S=P.program;i.uniformBlockBinding(y,S)}function c(y,P){let S=r[y.id];S===void 0&&(m(y),S=h(y),r[y.id]=S,y.addEventListener("dispose",v));let D=P.program;i.updateUBOMapping(y,D);let w=t.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function h(y){let P=u();y.__bindingPointIndex=P;let S=n.createBuffer(),D=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,D,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,P,S),S}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let P=r[y.id],S=y.uniforms,D=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let w=0,F=S.length;w<F;w++){let d=Array.isArray(S[w])?S[w]:[S[w]];for(let x=0,_=d.length;x<_;x++){let M=d[x];if(p(M,w,x,D)===!0){let E=M.__offset,R=Array.isArray(M.value)?M.value:[M.value],L=0;for(let I=0;I<R.length;I++){let N=R[I],O=b(N);typeof N=="number"||typeof N=="boolean"?(M.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,E+L,M.__data)):N.isMatrix3?(M.__data[0]=N.elements[0],M.__data[1]=N.elements[1],M.__data[2]=N.elements[2],M.__data[3]=0,M.__data[4]=N.elements[3],M.__data[5]=N.elements[4],M.__data[6]=N.elements[5],M.__data[7]=0,M.__data[8]=N.elements[6],M.__data[9]=N.elements[7],M.__data[10]=N.elements[8],M.__data[11]=0):(N.toArray(M.__data,L),L+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,P,S,D){let w=y.value,F=P+"_"+S;if(D[F]===void 0)return typeof w=="number"||typeof w=="boolean"?D[F]=w:D[F]=w.clone(),!0;{let d=D[F];if(typeof w=="number"||typeof w=="boolean"){if(d!==w)return D[F]=w,!0}else if(d.equals(w)===!1)return d.copy(w),!0}return!1}function m(y){let P=y.uniforms,S=0,D=16;for(let F=0,d=P.length;F<d;F++){let x=Array.isArray(P[F])?P[F]:[P[F]];for(let _=0,M=x.length;_<M;_++){let E=x[_],R=Array.isArray(E.value)?E.value:[E.value];for(let L=0,I=R.length;L<I;L++){let N=R[L],O=b(N),U=S%D,z=U%O.boundary,X=U+z;S+=z,X!==0&&D-X<O.storage&&(S+=D-X),E.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=S,S+=O.storage}}}let w=S%D;return w>0&&(S+=D-w),y.__size=S,y.__cache={},this}function b(y){let P={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(P.boundary=4,P.storage=4):y.isVector2?(P.boundary=8,P.storage=8):y.isVector3||y.isColor?(P.boundary=16,P.storage=12):y.isVector4?(P.boundary=16,P.storage=16):y.isMatrix3?(P.boundary=48,P.storage=48):y.isMatrix4?(P.boundary=64,P.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Wt("WebGLRenderer: Unsupported uniform value type.",y),P}function v(y){let P=y.target;P.removeEventListener("dispose",v);let S=o.indexOf(P.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function g(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}var PA=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),xr=null;function IA(){return xr===null&&(xr=new tu(PA,32,32,Iu,Ts),xr.minFilter=$n,xr.magFilter=$n,xr.wrapS=Yn,xr.wrapT=Yn,xr.generateMipmaps=!1,xr.needsUpdate=!0),xr}var hh=class{constructor(t={}){let{canvas:e=Xx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=new Set([Lu,Du,Pu]),b=new Set([Ri,Wr,To,Ao,Cu,Ru]),v=new Uint32Array(4),g=new Int32Array(4),y=null,P=null,S=[],D=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,F=!1;this._outputColorSpace=qn;let d=0,x=0,_=null,M=-1,E=null,R=new Pe,L=new Pe,I=null,N=new Ft(0),O=0,U=e.width,z=e.height,X=1,$=null,tt=null,it=new Pe(0,0,U,z),ht=new Pe(0,0,U,z),rt=!1,q=new Mo,K=!1,ft=!1,lt=new Ue,mt=new J,pt=new Pe,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function vt(){return _===null?X:1}let G=i;function Ut(H,Z){return e.getContext(H,Z)}try{let H={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"181"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),G===null){let Z="webgl2";if(G=Ut(Z,H),G===null)throw Ut(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw H("WebGLRenderer: "+H.message),H}let te,ue,At,de,Dt,kt,W,V,Q,ot,ct,st,Nt,Mt,Vt,Lt,ut,gt,Xt,Ht,Tt,$t,Y,St;function _t(){te=new YE(G),te.init(),$t=new SA(G,te),ue=new BE(G,te,t,$t),At=new wA(G,te),ue.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),de=new jE(G),Dt=new cA,kt=new MA(G,te,At,Dt,ue,$t,de),W=new VE(w),V=new qE(w),Q=new tM(G),Y=new OE(G,Q),ot=new $E(G,Q,de,Y),ct=new JE(G,ot,Q,de),Xt=new KE(G,ue,kt),Lt=new kE(Dt),st=new lA(w,W,V,te,ue,Y,Lt),Nt=new CA(w,Dt),Mt=new hA,Vt=new gA(te),gt=new UE(w,W,V,At,ct,p,l),ut=new vA(w,ct,ue),St=new RA(G,de,ue,At),Ht=new FE(G,te,de),Tt=new ZE(G,te,de),de.programs=st.programs,w.capabilities=ue,w.extensions=te,w.properties=Dt,w.renderLists=Mt,w.shadowMap=ut,w.state=At,w.info=de}_t();let bt=new jd(w,G);this.xr=bt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let H=te.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=te.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(H){H!==void 0&&(X=H,this.setSize(U,z,!1))},this.getSize=function(H){return H.set(U,z)},this.setSize=function(H,Z,et=!0){if(bt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}U=H,z=Z,e.width=Math.floor(H*X),e.height=Math.floor(Z*X),et===!0&&(e.style.width=H+"px",e.style.height=Z+"px"),this.setViewport(0,0,H,Z)},this.getDrawingBufferSize=function(H){return H.set(U*X,z*X).floor()},this.setDrawingBufferSize=function(H,Z,et){U=H,z=Z,X=et,e.width=Math.floor(H*et),e.height=Math.floor(Z*et),this.setViewport(0,0,H,Z)},this.getCurrentViewport=function(H){return H.copy(R)},this.getViewport=function(H){return H.copy(it)},this.setViewport=function(H,Z,et,nt){H.isVector4?it.set(H.x,H.y,H.z,H.w):it.set(H,Z,et,nt),At.viewport(R.copy(it).multiplyScalar(X).round())},this.getScissor=function(H){return H.copy(ht)},this.setScissor=function(H,Z,et,nt){H.isVector4?ht.set(H.x,H.y,H.z,H.w):ht.set(H,Z,et,nt),At.scissor(L.copy(ht).multiplyScalar(X).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(H){At.setScissorTest(rt=H)},this.setOpaqueSort=function(H){$=H},this.setTransparentSort=function(H){tt=H},this.getClearColor=function(H){return H.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(H=!0,Z=!0,et=!0){let nt=0;if(H){let j=!1;if(_!==null){let xt=_.texture.format;j=m.has(xt)}if(j){let xt=_.texture.type,Et=b.has(xt),Pt=gt.getClearColor(),Ct=gt.getClearAlpha(),Gt=Pt.r,qt=Pt.g,Ot=Pt.b;Et?(v[0]=Gt,v[1]=qt,v[2]=Ot,v[3]=Ct,G.clearBufferuiv(G.COLOR,0,v)):(g[0]=Gt,g[1]=qt,g[2]=Ot,g[3]=Ct,G.clearBufferiv(G.COLOR,0,g))}else nt|=G.COLOR_BUFFER_BIT}Z&&(nt|=G.DEPTH_BUFFER_BIT),et&&(nt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),gt.dispose(),Mt.dispose(),Vt.dispose(),Dt.dispose(),W.dispose(),V.dispose(),ct.dispose(),Y.dispose(),St.dispose(),st.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",wm),bt.removeEventListener("sessionend",Mm),es.stop()};function dt(H){H.preventDefault(),Id("WebGLRenderer: Context Lost."),F=!0}function at(){Id("WebGLRenderer: Context Restored."),F=!1;let H=de.autoReset,Z=ut.enabled,et=ut.autoUpdate,nt=ut.needsUpdate,j=ut.type;_t(),de.autoReset=H,ut.enabled=Z,ut.autoUpdate=et,ut.needsUpdate=nt,ut.type=j}function Rt(H){re("WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function Zt(H){let Z=H.target;Z.removeEventListener("dispose",Zt),ve(Z)}function ve(H){pe(H),Dt.remove(H)}function pe(H){let Z=Dt.get(H).programs;Z!==void 0&&(Z.forEach(function(et){st.releaseProgram(et)}),H.isShaderMaterial&&st.releaseShaderCache(H))}this.renderBufferDirect=function(H,Z,et,nt,j,xt){Z===null&&(Z=Bt);let Et=j.isMesh&&j.matrixWorld.determinant()<0,Pt=C1(H,Z,et,nt,j);At.setMaterial(nt,Et);let Ct=et.index,Gt=1;if(nt.wireframe===!0){if(Ct=ot.getWireframeAttribute(et),Ct===void 0)return;Gt=2}let qt=et.drawRange,Ot=et.attributes.position,se=qt.start*Gt,me=(qt.start+qt.count)*Gt;xt!==null&&(se=Math.max(se,xt.start*Gt),me=Math.min(me,(xt.start+xt.count)*Gt)),Ct!==null?(se=Math.max(se,0),me=Math.min(me,Ct.count)):Ot!=null&&(se=Math.max(se,0),me=Math.min(me,Ot.count));let De=me-se;if(De<0||De===1/0)return;Y.setup(j,nt,Pt,et,Ct);let Le,_e=Ht;if(Ct!==null&&(Le=Q.get(Ct),_e=Tt,_e.setIndex(Le)),j.isMesh)nt.wireframe===!0?(At.setLineWidth(nt.wireframeLinewidth*vt()),_e.setMode(G.LINES)):_e.setMode(G.TRIANGLES);else if(j.isLine){let zt=nt.linewidth;zt===void 0&&(zt=1),At.setLineWidth(zt*vt()),j.isLineSegments?_e.setMode(G.LINES):j.isLineLoop?_e.setMode(G.LINE_LOOP):_e.setMode(G.LINE_STRIP)}else j.isPoints?_e.setMode(G.POINTS):j.isSprite&&_e.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)bo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))_e.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let zt=j._multiDrawStarts,Te=j._multiDrawCounts,ce=j._multiDrawCount,Bn=Ct?Q.get(Ct).bytesPerElement:1,qs=Dt.get(nt).currentProgram.getUniforms();for(let kn=0;kn<ce;kn++)qs.setValue(G,"_gl_DrawID",kn),_e.render(zt[kn]/Bn,Te[kn])}else if(j.isInstancedMesh)_e.renderInstances(se,De,j.count);else if(et.isInstancedBufferGeometry){let zt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Te=Math.min(et.instanceCount,zt);_e.renderInstances(se,De,Te)}else _e.render(se,De)};function Ni(H,Z,et){H.transparent===!0&&H.side===Dn&&H.forceSinglePass===!1?(H.side=En,H.needsUpdate=!0,$l(H,Z,et),H.side=fr,H.needsUpdate=!0,$l(H,Z,et),H.side=Dn):$l(H,Z,et)}this.compile=function(H,Z,et=null){et===null&&(et=H),P=Vt.get(et),P.init(Z),D.push(P),et.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(P.pushLight(j),j.castShadow&&P.pushShadow(j))}),H!==et&&H.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(P.pushLight(j),j.castShadow&&P.pushShadow(j))}),P.setupLights();let nt=new Set;return H.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let xt=j.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let Pt=xt[Et];Ni(Pt,et,j),nt.add(Pt)}else Ni(xt,et,j),nt.add(xt)}),P=D.pop(),nt},this.compileAsync=function(H,Z,et=null){let nt=this.compile(H,Z,et);return new Promise(j=>{function xt(){if(nt.forEach(function(Et){Dt.get(Et).currentProgram.isReady()&&nt.delete(Et)}),nt.size===0){j(H);return}setTimeout(xt,10)}te.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let bi=null;function A1(H){bi&&bi(H)}function wm(){es.stop()}function Mm(){es.start()}let es=new _g;es.setAnimationLoop(A1),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(H){bi=H,bt.setAnimationLoop(H),H===null?es.stop():es.start()},bt.addEventListener("sessionstart",wm),bt.addEventListener("sessionend",Mm),this.render=function(H,Z){if(Z!==void 0&&Z.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(Z),Z=bt.getCamera()),H.isScene===!0&&H.onBeforeRender(w,H,Z,_),P=Vt.get(H,D.length),P.init(Z),D.push(P),lt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),q.setFromProjectionMatrix(lt,Ai,Z.reversedDepth),ft=this.localClippingEnabled,K=Lt.init(this.clippingPlanes,ft),y=Mt.get(H,S.length),y.init(),S.push(y),bt.enabled===!0&&bt.isPresenting===!0){let xt=w.xr.getDepthSensingMesh();xt!==null&&yf(xt,Z,-1/0,w.sortObjects)}yf(H,Z,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort($,tt),wt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,wt&&gt.addToRenderList(y,H),this.info.render.frame++,K===!0&&Lt.beginShadows();let et=P.state.shadowsArray;ut.render(et,H,Z),K===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=y.opaque,j=y.transmissive;if(P.setupLights(),Z.isArrayCamera){let xt=Z.cameras;if(j.length>0)for(let Et=0,Pt=xt.length;Et<Pt;Et++){let Ct=xt[Et];Em(nt,j,H,Ct)}wt&&gt.render(H);for(let Et=0,Pt=xt.length;Et<Pt;Et++){let Ct=xt[Et];Sm(y,H,Ct,Ct.viewport)}}else j.length>0&&Em(nt,j,H,Z),wt&&gt.render(H),Sm(y,H,Z);_!==null&&x===0&&(kt.updateMultisampleRenderTarget(_),kt.updateRenderTargetMipmap(_)),H.isScene===!0&&H.onAfterRender(w,H,Z),Y.resetDefaultState(),M=-1,E=null,D.pop(),D.length>0?(P=D[D.length-1],K===!0&&Lt.setGlobalState(w.clippingPlanes,P.state.camera)):P=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function yf(H,Z,et,nt){if(H.visible===!1)return;if(H.layers.test(Z.layers)){if(H.isGroup)et=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(Z);else if(H.isLight)P.pushLight(H),H.castShadow&&P.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||q.intersectsSprite(H)){nt&&pt.setFromMatrixPosition(H.matrixWorld).applyMatrix4(lt);let Et=ct.update(H),Pt=H.material;Pt.visible&&y.push(H,Et,Pt,et,pt.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||q.intersectsObject(H))){let Et=ct.update(H),Pt=H.material;if(nt&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),pt.copy(H.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),pt.copy(Et.boundingSphere.center)),pt.applyMatrix4(H.matrixWorld).applyMatrix4(lt)),Array.isArray(Pt)){let Ct=Et.groups;for(let Gt=0,qt=Ct.length;Gt<qt;Gt++){let Ot=Ct[Gt],se=Pt[Ot.materialIndex];se&&se.visible&&y.push(H,Et,se,et,pt.z,Ot)}}else Pt.visible&&y.push(H,Et,Pt,et,pt.z,null)}}let xt=H.children;for(let Et=0,Pt=xt.length;Et<Pt;Et++)yf(xt[Et],Z,et,nt)}function Sm(H,Z,et,nt){let{opaque:j,transmissive:xt,transparent:Et}=H;P.setupLightsView(et),K===!0&&Lt.setGlobalState(w.clippingPlanes,et),nt&&At.viewport(R.copy(nt)),j.length>0&&Yl(j,Z,et),xt.length>0&&Yl(xt,Z,et),Et.length>0&&Yl(Et,Z,et),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Em(H,Z,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;P.state.transmissionRenderTarget[nt.id]===void 0&&(P.state.transmissionRenderTarget[nt.id]=new Vi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ts:Ri,minFilter:Gr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let xt=P.state.transmissionRenderTarget[nt.id],Et=nt.viewport||R;xt.setSize(Et.z*w.transmissionResolutionScale,Et.w*w.transmissionResolutionScale);let Pt=w.getRenderTarget(),Ct=w.getActiveCubeFace(),Gt=w.getActiveMipmapLevel();w.setRenderTarget(xt),w.getClearColor(N),O=w.getClearAlpha(),O<1&&w.setClearColor(16777215,.5),w.clear(),wt&&gt.render(et);let qt=w.toneMapping;w.toneMapping=pr;let Ot=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),P.setupLightsView(nt),K===!0&&Lt.setGlobalState(w.clippingPlanes,nt),Yl(H,et,nt),kt.updateMultisampleRenderTarget(xt),kt.updateRenderTargetMipmap(xt),te.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let me=0,De=Z.length;me<De;me++){let Le=Z[me],{object:_e,geometry:zt,material:Te,group:ce}=Le;if(Te.side===Dn&&_e.layers.test(nt.layers)){let Bn=Te.side;Te.side=En,Te.needsUpdate=!0,Tm(_e,et,nt,zt,Te,ce),Te.side=Bn,Te.needsUpdate=!0,se=!0}}se===!0&&(kt.updateMultisampleRenderTarget(xt),kt.updateRenderTargetMipmap(xt))}w.setRenderTarget(Pt,Ct,Gt),w.setClearColor(N,O),Ot!==void 0&&(nt.viewport=Ot),w.toneMapping=qt}function Yl(H,Z,et){let nt=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,xt=H.length;j<xt;j++){let Et=H[j],{object:Pt,geometry:Ct,group:Gt}=Et,qt=Et.material;qt.allowOverride===!0&&nt!==null&&(qt=nt),Pt.layers.test(et.layers)&&Tm(Pt,Z,et,Ct,qt,Gt)}}function Tm(H,Z,et,nt,j,xt){H.onBeforeRender(w,Z,et,nt,j,xt),H.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),j.onBeforeRender(w,Z,et,nt,H,xt),j.transparent===!0&&j.side===Dn&&j.forceSinglePass===!1?(j.side=En,j.needsUpdate=!0,w.renderBufferDirect(et,Z,nt,j,H,xt),j.side=fr,j.needsUpdate=!0,w.renderBufferDirect(et,Z,nt,j,H,xt),j.side=Dn):w.renderBufferDirect(et,Z,nt,j,H,xt),H.onAfterRender(w,Z,et,nt,j,xt)}function $l(H,Z,et){Z.isScene!==!0&&(Z=Bt);let nt=Dt.get(H),j=P.state.lights,xt=P.state.shadowsArray,Et=j.state.version,Pt=st.getParameters(H,j.state,xt,Z,et),Ct=st.getProgramCacheKey(Pt),Gt=nt.programs;nt.environment=H.isMeshStandardMaterial?Z.environment:null,nt.fog=Z.fog,nt.envMap=(H.isMeshStandardMaterial?V:W).get(H.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&H.envMap===null?Z.environmentRotation:H.envMapRotation,Gt===void 0&&(H.addEventListener("dispose",Zt),Gt=new Map,nt.programs=Gt);let qt=Gt.get(Ct);if(qt!==void 0){if(nt.currentProgram===qt&&nt.lightsStateVersion===Et)return Cm(H,Pt),qt}else Pt.uniforms=st.getUniforms(H),H.onBeforeCompile(Pt,w),qt=st.acquireProgram(Pt,Ct),Gt.set(Ct,qt),nt.uniforms=Pt.uniforms;let Ot=nt.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Ot.clippingPlanes=Lt.uniform),Cm(H,Pt),nt.needsLights=P1(H),nt.lightsStateVersion=Et,nt.needsLights&&(Ot.ambientLightColor.value=j.state.ambient,Ot.lightProbe.value=j.state.probe,Ot.directionalLights.value=j.state.directional,Ot.directionalLightShadows.value=j.state.directionalShadow,Ot.spotLights.value=j.state.spot,Ot.spotLightShadows.value=j.state.spotShadow,Ot.rectAreaLights.value=j.state.rectArea,Ot.ltc_1.value=j.state.rectAreaLTC1,Ot.ltc_2.value=j.state.rectAreaLTC2,Ot.pointLights.value=j.state.point,Ot.pointLightShadows.value=j.state.pointShadow,Ot.hemisphereLights.value=j.state.hemi,Ot.directionalShadowMap.value=j.state.directionalShadowMap,Ot.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ot.spotShadowMap.value=j.state.spotShadowMap,Ot.spotLightMatrix.value=j.state.spotLightMatrix,Ot.spotLightMap.value=j.state.spotLightMap,Ot.pointShadowMap.value=j.state.pointShadowMap,Ot.pointShadowMatrix.value=j.state.pointShadowMatrix),nt.currentProgram=qt,nt.uniformsList=null,qt}function Am(H){if(H.uniformsList===null){let Z=H.currentProgram.getUniforms();H.uniformsList=Io.seqWithValue(Z.seq,H.uniforms)}return H.uniformsList}function Cm(H,Z){let et=Dt.get(H);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.batchingColor=Z.batchingColor,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.instancingMorph=Z.instancingMorph,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function C1(H,Z,et,nt,j){Z.isScene!==!0&&(Z=Bt),kt.resetTextureUnits();let xt=Z.fog,Et=nt.isMeshStandardMaterial?Z.environment:null,Pt=_===null?w.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:gs,Ct=(nt.isMeshStandardMaterial?V:W).get(nt.envMap||Et),Gt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,qt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ot=!!et.morphAttributes.position,se=!!et.morphAttributes.normal,me=!!et.morphAttributes.color,De=pr;nt.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(De=w.toneMapping);let Le=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,_e=Le!==void 0?Le.length:0,zt=Dt.get(nt),Te=P.state.lights;if(K===!0&&(ft===!0||H!==E)){let yn=H===E&&nt.id===M;Lt.setState(nt,H,yn)}let ce=!1;nt.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Te.state.version||zt.outputColorSpace!==Pt||j.isBatchedMesh&&zt.batching===!1||!j.isBatchedMesh&&zt.batching===!0||j.isBatchedMesh&&zt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&zt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&zt.instancing===!1||!j.isInstancedMesh&&zt.instancing===!0||j.isSkinnedMesh&&zt.skinning===!1||!j.isSkinnedMesh&&zt.skinning===!0||j.isInstancedMesh&&zt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&zt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&zt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&zt.instancingMorph===!1&&j.morphTexture!==null||zt.envMap!==Ct||nt.fog===!0&&zt.fog!==xt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==Lt.numPlanes||zt.numIntersection!==Lt.numIntersection)||zt.vertexAlphas!==Gt||zt.vertexTangents!==qt||zt.morphTargets!==Ot||zt.morphNormals!==se||zt.morphColors!==me||zt.toneMapping!==De||zt.morphTargetsCount!==_e)&&(ce=!0):(ce=!0,zt.__version=nt.version);let Bn=zt.currentProgram;ce===!0&&(Bn=$l(nt,Z,j));let qs=!1,kn=!1,ga=!1,Ae=Bn.getUniforms(),Cn=zt.uniforms;if(At.useProgram(Bn.program)&&(qs=!0,kn=!0,ga=!0),nt.id!==M&&(M=nt.id,kn=!0),qs||E!==H){At.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),Ae.setValue(G,"projectionMatrix",H.projectionMatrix),Ae.setValue(G,"viewMatrix",H.matrixWorldInverse);let Rn=Ae.map.cameraPosition;Rn!==void 0&&Rn.setValue(G,mt.setFromMatrixPosition(H.matrixWorld)),ue.logarithmicDepthBuffer&&Ae.setValue(G,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ae.setValue(G,"isOrthographic",H.isOrthographicCamera===!0),E!==H&&(E=H,kn=!0,ga=!0)}if(j.isSkinnedMesh){Ae.setOptional(G,j,"bindMatrix"),Ae.setOptional(G,j,"bindMatrixInverse");let yn=j.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ae.setValue(G,"boneTexture",yn.boneTexture,kt))}j.isBatchedMesh&&(Ae.setOptional(G,j,"batchingTexture"),Ae.setValue(G,"batchingTexture",j._matricesTexture,kt),Ae.setOptional(G,j,"batchingIdTexture"),Ae.setValue(G,"batchingIdTexture",j._indirectTexture,kt),Ae.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Ae.setValue(G,"batchingColorTexture",j._colorsTexture,kt));let Kn=et.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&Xt.update(j,et,Bn),(kn||zt.receiveShadow!==j.receiveShadow)&&(zt.receiveShadow=j.receiveShadow,Ae.setValue(G,"receiveShadow",j.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Cn.envMap.value=Ct,Cn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Z.environment!==null&&(Cn.envMapIntensity.value=Z.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=IA()),kn&&(Ae.setValue(G,"toneMappingExposure",w.toneMappingExposure),zt.needsLights&&R1(Cn,ga),xt&&nt.fog===!0&&Nt.refreshFogUniforms(Cn,xt),Nt.refreshMaterialUniforms(Cn,nt,X,z,P.state.transmissionRenderTarget[H.id]),Io.upload(G,Am(zt),Cn,kt)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Io.upload(G,Am(zt),Cn,kt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ae.setValue(G,"center",j.center),Ae.setValue(G,"modelViewMatrix",j.modelViewMatrix),Ae.setValue(G,"normalMatrix",j.normalMatrix),Ae.setValue(G,"modelMatrix",j.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let yn=nt.uniformsGroups;for(let Rn=0,wf=yn.length;Rn<wf;Rn++){let ns=yn[Rn];St.update(ns,Bn),St.bind(ns,Bn)}}return Bn}function R1(H,Z){H.ambientLightColor.needsUpdate=Z,H.lightProbe.needsUpdate=Z,H.directionalLights.needsUpdate=Z,H.directionalLightShadows.needsUpdate=Z,H.pointLights.needsUpdate=Z,H.pointLightShadows.needsUpdate=Z,H.spotLights.needsUpdate=Z,H.spotLightShadows.needsUpdate=Z,H.rectAreaLights.needsUpdate=Z,H.hemisphereLights.needsUpdate=Z}function P1(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return d},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(H,Z,et){let nt=Dt.get(H);nt.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Dt.get(H.texture).__webglTexture=Z,Dt.get(H.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:et,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,Z){let et=Dt.get(H);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0};let I1=G.createFramebuffer();this.setRenderTarget=function(H,Z=0,et=0){_=H,d=Z,x=et;let nt=!0,j=null,xt=!1,Et=!1;if(H){let Ct=Dt.get(H);if(Ct.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(G.FRAMEBUFFER,null),nt=!1;else if(Ct.__webglFramebuffer===void 0)kt.setupRenderTarget(H);else if(Ct.__hasExternalTextures)kt.rebindTextures(H,Dt.get(H.texture).__webglTexture,Dt.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let Ot=H.depthTexture;if(Ct.__boundDepthTexture!==Ot){if(Ot!==null&&Dt.has(Ot)&&(H.width!==Ot.image.width||H.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(H)}}let Gt=H.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Et=!0);let qt=Dt.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(qt[Z])?j=qt[Z][et]:j=qt[Z],xt=!0):H.samples>0&&kt.useMultisampledRTT(H)===!1?j=Dt.get(H).__webglMultisampledFramebuffer:Array.isArray(qt)?j=qt[et]:j=qt,R.copy(H.viewport),L.copy(H.scissor),I=H.scissorTest}else R.copy(it).multiplyScalar(X).floor(),L.copy(ht).multiplyScalar(X).floor(),I=rt;if(et!==0&&(j=I1),At.bindFramebuffer(G.FRAMEBUFFER,j)&&nt&&At.drawBuffers(H,j),At.viewport(R),At.scissor(L),At.setScissorTest(I),xt){let Ct=Dt.get(H.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ct.__webglTexture,et)}else if(Et){let Ct=Z;for(let Gt=0;Gt<H.textures.length;Gt++){let qt=Dt.get(H.textures[Gt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,et,Ct)}}else if(H!==null&&et!==0){let Ct=Dt.get(H.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ct.__webglTexture,et)}M=-1},this.readRenderTargetPixels=function(H,Z,et,nt,j,xt,Et,Pt=0){if(!(H&&H.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Dt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Et!==void 0&&(Ct=Ct[Et]),Ct){At.bindFramebuffer(G.FRAMEBUFFER,Ct);try{let Gt=H.textures[Pt],qt=Gt.format,Ot=Gt.type;if(!ue.textureFormatReadable(qt)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Ot)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=H.width-nt&&et>=0&&et<=H.height-j&&(H.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt),G.readPixels(Z,et,nt,j,$t.convert(qt),$t.convert(Ot),xt))}finally{let Gt=_!==null?Dt.get(_).__webglFramebuffer:null;At.bindFramebuffer(G.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(H,Z,et,nt,j,xt,Et,Pt=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Dt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Et!==void 0&&(Ct=Ct[Et]),Ct)if(Z>=0&&Z<=H.width-nt&&et>=0&&et<=H.height-j){At.bindFramebuffer(G.FRAMEBUFFER,Ct);let Gt=H.textures[Pt],qt=Gt.format,Ot=Gt.type;if(!ue.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,se),G.bufferData(G.PIXEL_PACK_BUFFER,xt.byteLength,G.STREAM_READ),H.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt),G.readPixels(Z,et,nt,j,$t.convert(qt),$t.convert(Ot),0);let me=_!==null?Dt.get(_).__webglFramebuffer:null;At.bindFramebuffer(G.FRAMEBUFFER,me);let De=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await qx(G,De,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,se),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xt),G.deleteBuffer(se),G.deleteSync(De),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,Z=null,et=0){let nt=Math.pow(2,-et),j=Math.floor(H.image.width*nt),xt=Math.floor(H.image.height*nt),Et=Z!==null?Z.x:0,Pt=Z!==null?Z.y:0;kt.setTexture2D(H,0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Et,Pt,j,xt),At.unbindTexture()};let D1=G.createFramebuffer(),L1=G.createFramebuffer();this.copyTextureToTexture=function(H,Z,et=null,nt=null,j=0,xt=null){xt===null&&(j!==0?(bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=j,j=0):xt=0);let Et,Pt,Ct,Gt,qt,Ot,se,me,De,Le=H.isCompressedTexture?H.mipmaps[xt]:H.image;if(et!==null)Et=et.max.x-et.min.x,Pt=et.max.y-et.min.y,Ct=et.isBox3?et.max.z-et.min.z:1,Gt=et.min.x,qt=et.min.y,Ot=et.isBox3?et.min.z:0;else{let Kn=Math.pow(2,-j);Et=Math.floor(Le.width*Kn),Pt=Math.floor(Le.height*Kn),H.isDataArrayTexture?Ct=Le.depth:H.isData3DTexture?Ct=Math.floor(Le.depth*Kn):Ct=1,Gt=0,qt=0,Ot=0}nt!==null?(se=nt.x,me=nt.y,De=nt.z):(se=0,me=0,De=0);let _e=$t.convert(Z.format),zt=$t.convert(Z.type),Te;Z.isData3DTexture?(kt.setTexture3D(Z,0),Te=G.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(kt.setTexture2DArray(Z,0),Te=G.TEXTURE_2D_ARRAY):(kt.setTexture2D(Z,0),Te=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);let ce=G.getParameter(G.UNPACK_ROW_LENGTH),Bn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),qs=G.getParameter(G.UNPACK_SKIP_PIXELS),kn=G.getParameter(G.UNPACK_SKIP_ROWS),ga=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Le.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Le.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Gt),G.pixelStorei(G.UNPACK_SKIP_ROWS,qt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ot);let Ae=H.isDataArrayTexture||H.isData3DTexture,Cn=Z.isDataArrayTexture||Z.isData3DTexture;if(H.isDepthTexture){let Kn=Dt.get(H),yn=Dt.get(Z),Rn=Dt.get(Kn.__renderTarget),wf=Dt.get(yn.__renderTarget);At.bindFramebuffer(G.READ_FRAMEBUFFER,Rn.__webglFramebuffer),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,wf.__webglFramebuffer);for(let ns=0;ns<Ct;ns++)Ae&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.get(H).__webglTexture,j,Ot+ns),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.get(Z).__webglTexture,xt,De+ns)),G.blitFramebuffer(Gt,qt,Et,Pt,se,me,Et,Pt,G.DEPTH_BUFFER_BIT,G.NEAREST);At.bindFramebuffer(G.READ_FRAMEBUFFER,null),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||H.isRenderTargetTexture||Dt.has(H)){let Kn=Dt.get(H),yn=Dt.get(Z);At.bindFramebuffer(G.READ_FRAMEBUFFER,D1),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,L1);for(let Rn=0;Rn<Ct;Rn++)Ae?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kn.__webglTexture,j,Ot+Rn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Kn.__webglTexture,j),Cn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,yn.__webglTexture,xt,De+Rn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yn.__webglTexture,xt),j!==0?G.blitFramebuffer(Gt,qt,Et,Pt,se,me,Et,Pt,G.COLOR_BUFFER_BIT,G.NEAREST):Cn?G.copyTexSubImage3D(Te,xt,se,me,De+Rn,Gt,qt,Et,Pt):G.copyTexSubImage2D(Te,xt,se,me,Gt,qt,Et,Pt);At.bindFramebuffer(G.READ_FRAMEBUFFER,null),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Cn?H.isDataTexture||H.isData3DTexture?G.texSubImage3D(Te,xt,se,me,De,Et,Pt,Ct,_e,zt,Le.data):Z.isCompressedArrayTexture?G.compressedTexSubImage3D(Te,xt,se,me,De,Et,Pt,Ct,_e,Le.data):G.texSubImage3D(Te,xt,se,me,De,Et,Pt,Ct,_e,zt,Le):H.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xt,se,me,Et,Pt,_e,zt,Le.data):H.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xt,se,me,Le.width,Le.height,_e,Le.data):G.texSubImage2D(G.TEXTURE_2D,xt,se,me,Et,Pt,_e,zt,Le);G.pixelStorei(G.UNPACK_ROW_LENGTH,ce),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Bn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,qs),G.pixelStorei(G.UNPACK_SKIP_ROWS,kn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ga),xt===0&&Z.generateMipmaps&&G.generateMipmap(Te),At.unbindTexture()},this.initRenderTarget=function(H){Dt.get(H).__webglFramebuffer===void 0&&kt.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?kt.setTextureCube(H,0):H.isData3DTexture?kt.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?kt.setTexture2DArray(H,0):kt.setTexture2D(H,0),At.unbindTexture()},this.resetState=function(){d=0,x=0,_=null,At.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Mg={type:"change"},Jd={type:"start"},Eg={type:"end"},ph=new vs,Sg=new ri,DA=Math.cos(70*Ld.DEG2RAD),$e=new J,Ln=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kd=1e-6,mh=class extends tl{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zr.ROTATE,MIDDLE:zr.DOLLY,RIGHT:zr.PAN},this.touches={ONE:Hr.ROTATE,TWO:Hr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new si,this._lastTargetPosition=new J,this._quat=new si().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Eo,this._sphericalDelta=new Eo,this._scale=1,this._panOffset=new J,this._rotateStart=new Yt,this._rotateEnd=new Yt,this._rotateDelta=new Yt,this._panStart=new Yt,this._panEnd=new Yt,this._panDelta=new Yt,this._dollyStart=new Yt,this._dollyEnd=new Yt,this._dollyDelta=new Yt,this._dollyDirection=new J,this._mouse=new Yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NA.bind(this),this._onPointerDown=LA.bind(this),this._onPointerUp=UA.bind(this),this._onContextMenu=HA.bind(this),this._onMouseWheel=BA.bind(this),this._onKeyDown=kA.bind(this),this._onTouchStart=VA.bind(this),this._onTouchMove=zA.bind(this),this._onMouseDown=OA.bind(this),this._onMouseMove=FA.bind(this),this._interceptControlDown=GA.bind(this),this._interceptControlUp=WA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Mg),this.update(),this.state=ge.NONE}update(t=null){let e=this.object.position;$e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Ln:i>Math.PI&&(i-=Ln),r<-Math.PI?r+=Ln:r>Math.PI&&(r-=Ln),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=$e.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new J(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new J(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ph.origin.copy(this.object.position),ph.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ph.direction))<DA?this.object.lookAt(this.target):(Sg.setFromNormalAndCoplanarPoint(this.object.up,this.target),ph.intersectPlane(Sg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Kd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kd||this._lastTargetPosition.distanceToSquared(this.target)>Kd?(this.dispatchEvent(Mg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ln/60*this.autoRotateSpeed*t:Ln/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){this.screenSpacePanning===!0?$e.setFromMatrixColumn(e,1):($e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e)),$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;$e.copy(r).sub(this.target);let s=$e.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=t-i.left,s=e-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function LA(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function NA(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function UA(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Eg),this.state=ge.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function OA(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case zr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case zr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Jd)}function FA(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function BA(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(Jd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Eg))}function kA(n){this.enabled!==!1&&this._handleKeyDown(n)}function VA(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Hr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case Hr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case Hr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case Hr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Jd)}function zA(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function HA(n){this.enabled!==!1&&n.preventDefault()}function GA(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function WA(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tg(n,t,e){let i=new Ft(e);return new Ka(n,t,i,i)}function hl(n,t,e){let i=_n(t,e);n.position.set(i.x,i.y,i.z)}function Qd(n,t){let[e,i,r]=t.items;n.rotation.x=It(e.numbers,0,0),n.rotation.y=It(r.numbers,0,0),n.rotation.z=It(i.numbers,0,0)}function _n(n,t){let e=t.scale,i=n.numbers,r=e*to(n.shape.unitAt(0,0),t.unitX).toNumber(),s=e*to(n.shape.unitAt(1,0),t.unitY).toNumber(),o=e*to(n.shape.unitAt(2,0),t.unitZ).toNumber();return new J(It(i,0,0)*r,It(i,2,0)*s,It(i,1,0)*o)}function qr(n,t,e){let i=`${e.fontSize.toString()}px ${e.fontFamily}`,r=document.createElement("canvas"),s=r.getContext("2d");if(s){s.font=i;let o=Math.max(1,1.1*Math.ceil(s.measureText(n).width)),a=e.fontSize;r.width=o,r.height=a,s.font=i,s.fillStyle=e.labelColor,s.textAlign="center",s.textBaseline="middle",s.fillText(n,o/2,a/2);let l=new Va(r);l.wrapS=Yn,l.wrapT=Yn;let c=new zi({map:l,transparent:!0,side:Dn}),h=e.labelScale*t/e.fontSize,u=new ws(o*h,a*h),f=new xn(u,c);return f.visible=!0,f}else throw new Error("could not create context for label")}function Ag(n,t){let e=n.material.map;if(e===null)console.log("no texture");else{let i=e.source.data,r=i.getContext("2d");if(r===null)console.log("no context");else{let s=1.1*Math.ceil(r.measureText(t).width),o=i.height;if(s>i.width){let a=r.font;i.width=s;let l=i.getContext("2d");l===null?console.log("no context"):(l.textAlign="center",l.font=a,l.textBaseline="middle",r=l)}else r.clearRect(0,0,i.width,i.height);r.fillText(t,s/2,o/2),e.needsUpdate=!0}}}var fl=new J,dl=new J,Cg=new Kt,xh=class extends dr{constructor(t,e=1,i=16711680){let r=new Be,s=t.geometry.attributes.normal.count,o=new Me(s*2*3,3);r.setAttribute("position",o),super(r,new Zn({color:i,toneMapped:!1})),this.object=t,this.size=e,this.type="VertexNormalsHelper",this.matrixAutoUpdate=!1,this.isVertexNormalsHelper=!0,this.update()}update(){this.object.updateMatrixWorld(!0),Cg.getNormalMatrix(this.object.matrixWorld);let t=this.object.matrixWorld,e=this.geometry.attributes.position,i=this.object.geometry;if(i){let r=i.attributes.position,s=i.attributes.normal,o=0;for(let a=0,l=r.count;a<l;a++)fl.fromBufferAttribute(r,a).applyMatrix4(t),dl.fromBufferAttribute(s,a),dl.applyMatrix3(Cg).normalize().multiplyScalar(this.size).add(fl),e.setXYZ(o,fl.x,fl.y,fl.z),o=o+1,e.setXYZ(o,dl.x,dl.y,dl.z),o=o+1}e.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};var XA=!1;function qA(n){return n.items[0].items.map(t=>t.items)}function YA(n){return n.items[1].items.map(t=>t.items)}function tp(n,t,e){let i=$A(t,e);if(n.add(i),XA){let r=new xh(i,1,16711680);n.add(r)}}function Rg(n,t,e){let[i,r,s,o,a]=t.items;if(a.value!==""){let l=n.getObjectByName(a.value);if(l){if(s.value)if(s.value.kind==="matrix")hl(l,s.value,e);else throw new Error("Mesh position must be a matrix");Qd(l,o)}else throw new Error(`Mesh with name ${a.value} not found`)}}function Pg(n){n.material.dispose(),n.geometry.dispose()}function $A(n,t){let[e,i,r,s,o,a,l]=n.items,c=l.value.toLowerCase(),h={wireframe:a.value,side:Dn,transparent:!1,opacity:1,vertexColors:!0},u;switch(c){case"normal":{u=new Xa(h);break}case"lambert":{u=new qa(h);break}case"phong":{u=new Wa(h);break}default:u=new zi(h)}let f=ZA(n,u,t,a.value);if(o.value!==""&&(f.name=o.value),f.position.x=0,f.position.y=0,f.position.z=0,r.value)if(r.value.kind==="matrix")hl(f,r.value,t);else throw new Error("Mesh position must be a matrix");return Qd(f,s),f}function ZA(n,t,e,i){let r=qA(n),s=YA(n),o=new Be,a=new Uint32Array(s.length*3),l=new Float32Array(r.length*3),c=[];for(let[f,p]of r.entries()){let m=_n(p[0],e);l[f*3+0]=m.x,l[f*3+1]=m.y,l[f*3+2]=m.z,c.push(m.x,m.y,m.z)}for(let[f,p]of s.entries())a[f*3+0]=It(p[0].numbers,0,0),a[f*3+1]=It(p[1].numbers,0,0),a[f*3+2]=It(p[2].numbers,0,0);let h=[],u=new Ft;for(let f of r)u.set(f[1].value),h.push(u.r,u.g,u.b),h.push(u.r,u.g,u.b),h.push(u.r,u.g,u.b);if(o.setIndex(new mn(a,1)),o.setAttribute("position",new mn(l,3)),o.setAttribute("color",new Me(h,3)),o=o.toNonIndexed(),o.computeVertexNormals(),i){let f=new Ga(o),p=new Zn({color:2236962,linewidth:2});return new dr(f,p)}else return new xn(o,t)}function jA(n){return n.items[0].items}function Ig(n){return n.items[1].value}function ep(n,t,e){n.add(KA(t,e))}function Dg(n){n.geometry.dispose()}function KA(n,t){let e=new Be,i=new Zn({color:Ig(n)===""?"#222222":Ig(n),transparent:!0,opacity:1});return e.setFromPoints(jA(n).map(s=>_n(s,t))),new ys(e,i)}function JA(n){return n.items[4].value}function QA(n){return n.items[3].value}function Lg(n,t,e){n.add(tC(t,e)),(QA(t)!==""||JA(t)!=="")&&n.add(eC(t,e))}function Ng(n,t,e){let[i,r,s,o,a]=t.items;if(s.value!==""){let l=n.getObjectByName(s.value);if(l){let[h,u]=Ug(r,e),f=a.value===""?"blue":a.value,p=_n(i,e);l.position.set(p.x,p.y,p.z),l.setDirection(h),l.setLength(u),l.setColor(f)}let c=n.getObjectByName(s.value+"_label");if(c){let h=_n(i,e).add(_n(r,e));c.position.set(h.x,h.y+.5*e.labelScale,h.z),Ag(c,o.value)}}}function tC(n,t){let[e,i,r,s,o]=n.items,a=o.value===""?"blue":o.value,l=_n(e,t),[c,h]=Ug(i,t),u=new Ja(c,l,h,a);return r.value!==""&&(u.name=r.value),u}function Ug(n,t){let e=_n(n,t),i=Math.hypot(e.x,e.y,e.z);return e.normalize(),[e,i]}function eC(n,t){let[e,i,r,s,o]=n.items,a=qr(s.value,.7,t),l=_n(e,t).add(_n(i,t));return a.position.set(l.x,l.y+.5*t.labelScale,l.z),r.value!==""&&(a.name=r.value+"_label"),a}function Og(n,t,e){let[i,r,s,o]=t.items,a=_n(i,e),l=_n(r,e),c=new Za(new Ft(s.value),It(o.numbers,0,0));c.position.set(a.x,a.y,a.z),c.target.position.set(l.x,l.y,l.z),n.add(c),n.add(c.target)}function Fg(n,t,e){let[i,r,s,o,a]=t.items,l=It(a.numbers,0,0),c=qr(i.value,l,{fontFamily:o.value===""?e.fontFamily:o.value,fontSize:e.fontSize*l,labelColor:s.value===""?e.labelColor:s.value,labelScale:e.labelScale});hl(c,r,e),n.add(c)}var gh=class{constructor(t){this.options=t;this.axisLabels=[];this.labelsVisible=!0;this.renderer=nC(t.width,t.height),this.root=this.renderer.domElement,this.scene=new ka,this.scene.background=new Ft(t.background),this.camera=rC(t),this.scene.add(this.camera),this.controls=iC(this.camera,this.root,t),this.controls.addEventListener("change",this.onChangeOrbit.bind(this)),this.body=new Xe,this.scene.add(this.body),this.camera.position.set(t.cameraX*t.scale,t.cameraY*t.scale,t.cameraZ*t.scale),this.camera.lookAt(this.body.position),this.updateLabelOrientations(),this.controls.update()}getRoot(){return this.root}loadScene(t){let[e,i,r,s,o,a,l]=t.items;for(let c of r.items)tp(this.body,c,this.options);for(let c of i.items)Lg(this.body,c,this.options);for(let c of s.items)ep(this.body,c,this.options);for(let c of o.items)Og(this.body,c,this.options);for(let c of l.items)Fg(this.body,c,this.options);this.updateLabelOrientations(),this.setAmbientLight(this.options.ambientColor??a.items[0].value,this.options.ambientIntensity??It(a.items[1].numbers,0,0))}updateScene(t){let[,e,i]=t.items;for(let r of e.items)Ng(this.body,r,this.options);for(let r of i.items)Rg(this.body,r,this.options)}render(){this.renderer.render(this.scene,this.camera),this.controls.autoRotate&&this.controls.update(),this.updateLabelOrientations()}clear(){for(;this.body.children.length>0;){let t=this.body.children[0];switch(t.type){case"Mesh":{Pg(t);break}case"Line":{Dg(t);break}}this.body.remove(t)}}dispose(){this.clear(),this.renderer.dispose(),this.controls.dispose(),this.axis?.dispose(),this.grid?.dispose(),this.ambientLight?.dispose()}resize(t,e){this.renderer.setSize(t,e)}hasLabels(){return this.labelsVisible}showLabels(){this.hasLabels()||(this.labelsVisible=!0,this.updateLabelOrientations())}hideLabels(){this.hasLabels()&&(this.labelsVisible=!1,this.updateLabelOrientations())}hasGrid(){return this.grid!==void 0}showGrid(){this.grid===void 0&&(this.grid=Tg(this.options.gridSize*this.options.scale,this.options.gridDivisions,this.options.gridColor),this.scene.add(this.grid))}hideGrid(){this.grid&&(this.scene.remove(this.grid),this.grid.dispose(),this.grid=void 0)}hasAxis(){return this.axis!==void 0}showAxis(){this.axis===void 0&&(this.axis=sC(this.options.axisSize*this.options.scale,this.options.axisColorsX,this.options.axisColorsY,this.options.axisColorsZ),this.scene.add(this.axis)),this.options.hideLabels||this.showAxisLabels()}hideAxis(){this.hideAxisLabels(),this.axis&&(this.scene.remove(this.axis),this.axis.dispose(),this.axis=void 0)}hasAxisLabels(){return this.axisLabels.length>0}showAxisLabels(){if(this.axisLabels.length===0){this.axisLabels=oC(this.options.axisSize*this.options.scale,.5,this.options);for(let t of this.axisLabels)this.scene.add(t);this.updateLabelOrientations()}}hideAxisLabels(){for(let t of this.axisLabels)this.scene.remove(t);this.axisLabels=[]}updateLabelOrientations(){for(let t of this.body.children)t.type==="Mesh"&&t.geometry.type==="PlaneGeometry"&&(t.rotation.x=this.camera.rotation.x,t.rotation.y=this.camera.rotation.y,t.rotation.z=this.camera.rotation.z,t.visible=this.hasLabels());for(let t of this.axisLabels)t.type==="Mesh"&&t.geometry.type==="PlaneGeometry"&&(t.rotation.x=this.camera.rotation.x,t.rotation.y=this.camera.rotation.y,t.rotation.z=this.camera.rotation.z,t.visible=this.hasLabels())}startAutoRotation(t){this.controls.autoRotateSpeed=60/(t??this.options.secondsPerRotation),this.controls.autoRotate=!0}stopAutoRotation(){this.controls.autoRotate=!1}isAutoRotating(){return this.controls.autoRotate}autoRotateSpeed(){return this.controls.autoRotate?60/this.controls.autoRotateSpeed:0}setAmbientLight(t,e){this.ambientLight===void 0&&(this.ambientLight=new ja,this.scene.add(this.ambientLight)),this.ambientLight.color=new Ft(t),this.ambientLight.intensity=e}onChangeOrbit(){this.updateLabelOrientations(),requestAnimationFrame(()=>{this.renderer.render(this.scene,this.camera)})}addPath(t,e){ep(this.body,t,e)}addMesh(t,e){tp(this.body,t,e)}};function nC(n,t){let e=new hh({antialias:!0,preserveDrawingBuffer:!0});return e.setSize(n,t),e}function iC(n,t,e){let i=new mh(n,t);return i.maxPolarAngle=Math.PI/1,i}function rC(n){switch(n.orthographic?"orthographic":"perspective"){case"perspective":return new rn(50,n.width/n.height,n.cameraNear*n.scale,n.cameraFar*n.scale);case"orthographic":return new So(.05*-n.width/2,.05*n.width/2,.05*n.height/2,.05*-n.height/2,n.cameraNear*n.scale,n.cameraFar*n.scale);default:throw new Error("Camera kind $kind unknown")}}function sC(n,t,e,i){let r=new Qa(n);return r.setColors(new Ft(t),new Ft(e),new Ft(i)),r}function oC(n,t,e){let i=[],r=e.unitX.toText(),s=e.unitY.toText(),o=e.unitZ.toText(),a=n*1.05,l=qr(`x[${r}]`,t,e),c=qr(`y[${s}]`,t,e),h=qr(`z[${o}]`,t,e);return l.position.set(a,0,0),h.position.set(0,a,0),c.position.set(0,0,a),i.push(l,c,h),i}var aC={orthographic:!1,axis:!1,axisSize:10,axisColorsX:"#eeaaaa",axisColorsY:"#aaeeaa",axisColorsZ:"#aaaaee",width:800,height:450,unitX:ae.ONE,unitY:ae.ONE,unitZ:ae.ONE,verbose:!1,fps:60,background:"#eeeeee",grid:!1,gridSize:20,gridDivisions:20,gridColor:"#dddddd",cameraNear:.1,cameraFar:2e3,cameraX:20,cameraY:10,cameraZ:20,hideLabels:!1,labelColor:"#0A0A0A",labelScale:1,fontFamily:"sans-serif",fontSize:100,autoRotation:!1,secondsPerRotation:30,scale:1},No=class{constructor(t,e){this.parent=t;this.TIME_UNIT=Ks("second");this.animating=!1;this.frameCounter=0;this.options={...aC,...e},this.environment=new gh(this.options),this.parent.appendChild(this.environment.getRoot()),this.options.grid&&this.showGrid(),this.options.axis&&this.showAxis(),this.options.autoRotation&&this.startAutoRotation(this.options.secondsPerRotation)}getDescription(){return this.initialScene?this.initialScene.items[0].value:void 0}isAnimation(){return this.callback!==void 0||this.statefulCallback!==void 0}frameNr(){return this.frameCounter}isRunning(){return this.animating}runningTime(){return this.frameCounter/this.options.fps}clear(){this.environment.clear()}dispose(){this.environment.dispose()}loadAnimation(t){let[e,i]=t;this.callback=e,this.statefulCallback=void 0,this.initialState=void 0,this.loadScene(i)}loadStatefulAnimation(t){let[e,i,r]=t;this.statefulCallback=i,this.initialState=e,this.callback=void 0,this.loadScene(r)}loadScene(t){this.initialScene=t,this.clear(),this.environment.loadScene(t),this.resetAnimation()}setRunning(t){if(this.animating&&!t&&this.pauseAnimation(),!this.animating&&t){if(this.animationScene===void 0)throw new Error("No scene elements to update");if(!this.isAnimation())throw new Error("No callback available in UpdateSpace");this.startAnimation(),this.draw()}}resize(t,e){this.environment.resize(t,e),this.draw()}hasLabels(){return this.environment.hasLabels()}showLabels(){this.environment.showLabels(),this.draw()}hideLabels(){this.environment.hideLabels(),this.draw()}hasGrid(){return this.environment.hasGrid()}showGrid(){this.environment.showGrid(),this.draw()}hideGrid(){this.environment.hideGrid(),this.draw()}hasAxis(){return this.environment.hasAxis()}showAxis(){this.environment.showAxis(),this.draw()}hideAxis(){this.environment.hideAxis(),this.draw()}hasAxisLabels(){return this.environment.hasAxisLabels()}showAxisLabels(){this.environment.showAxisLabels(),this.draw()}hideAxisLabels(){this.environment.hideAxisLabels(),this.draw()}startAutoRotation(t){this.environment.startAutoRotation(t),this.draw()}stopAutoRotation(){this.environment.stopAutoRotation()}autoRotateSpeed(){return this.environment.autoRotateSpeed()}setAmbientLight(t,e){this.environment.setAmbientLight(t,e)}updateScene(){if(this.animationScene===void 0)throw new Error("No scene elements to update");if(!(this.callback||this.statefulCallback))throw new Error("No callback available in UpdateSpace");if(this.statefulCallback&&!this.initialState)throw new Error("No initial value available in UpdateSpace");this.moveSceneForward(),this.draw()}draw(){this.animationRequest===void 0&&(this.animationRequest=requestAnimationFrame(this.render.bind(this)))}startAnimation(){this.animating=!0}resetAnimation(){this.animationScene=this.initialScene,this.animationState=this.initialState,this.frameCounter=0}pauseAnimation(){this.animationRequest!==void 0&&!this.environment.isAutoRotating()&&(globalThis.cancelAnimationFrame(this.animationRequest),this.animationRequest=void 0),this.animating=!1}render(){this.animationRequest=void 0,this.animating&&this.isAnimation()&&this.moveSceneForward(),this.environment.render(),(this.animating||this.environment.isAutoRotating())&&this.draw()}moveSceneForward(){if(this.frameCounter++,this.animationScene){if(this.callback)this.animationScene=this.callback.call(ls(this.runningTime(),this.TIME_UNIT),this.animationScene);else if(this.statefulCallback){let t=this.animationState??this.initialState;if(t){let[e,i]=this.statefulCallback.call(ls(this.runningTime(),this.TIME_UNIT),t,this.animationScene);this.animationState=e,this.animationScene=i}else throw new Error("no state to recalculate scene for animation")}else throw new Error("no callback to recalculate scene for animation");this.environment.updateScene(this.animationScene)}else throw new Error("no animation scene for animation")}addPath(t,e){let i={unitX:this.options.unitX,unitY:this.options.unitX,unitZ:this.options.unitX,scale:1};e&&(i={...i,...e}),this.environment.addPath(t,i)}addMesh(t,e){let i={unitX:this.options.unitX,unitY:this.options.unitX,unitZ:this.options.unitX,scale:1};e&&(i={...i,...e}),this.environment.addMesh(t,i)}};function qi(n,t){return n==null||t==null?NaN:n<t?-1:n>t?1:n>=t?0:NaN}function np(n,t){return n==null||t==null?NaN:t<n?-1:t>n?1:t>=n?0:NaN}function _h(n){let t,e,i;n.length!==2?(t=qi,e=(a,l)=>qi(n(a),l),i=(a,l)=>n(a)-l):(t=n===qi||n===np?n:lC,e=n,i=n);function r(a,l,c=0,h=a.length){if(c<h){if(t(l,l)!==0)return h;do{let u=c+h>>>1;e(a[u],l)<0?c=u+1:h=u}while(c<h)}return c}function s(a,l,c=0,h=a.length){if(c<h){if(t(l,l)!==0)return h;do{let u=c+h>>>1;e(a[u],l)<=0?c=u+1:h=u}while(c<h)}return c}function o(a,l,c=0,h=a.length){let u=r(a,l,c,h-1);return u>c&&i(a[u-1],l)>-i(a[u],l)?u-1:u}return{left:r,center:o,right:s}}function lC(){return 0}function bh(n){return n===null?NaN:+n}function*Bg(n,t){if(t===void 0)for(let e of n)e!=null&&(e=+e)>=e&&(yield e);else{let e=-1;for(let i of n)(i=t(i,++e,n))!=null&&(i=+i)>=i&&(yield i)}}var kg=_h(qi),Vg=kg.right,cC=kg.left,uC=_h(bh).center,pl=Vg;function ip(n,t){let e=0;if(t===void 0)for(let i of n)i!=null&&(i=+i)>=i&&++e;else{let i=-1;for(let r of n)(r=t(r,++i,n))!=null&&(r=+r)>=r&&++e}return e}function ml(n,t){let e,i;if(t===void 0)for(let r of n)r!=null&&(e===void 0?r>=r&&(e=i=r):(e>r&&(e=r),i<r&&(i=r)));else{let r=-1;for(let s of n)(s=t(s,++r,n))!=null&&(e===void 0?s>=s&&(e=i=s):(e>s&&(e=s),i<s&&(i=s)))}return[e,i]}var Uo=class extends Map{constructor(t,e=dC){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:e}}),t!=null)for(let[i,r]of t)this.set(i,r)}get(t){return super.get(zg(this,t))}has(t){return super.has(zg(this,t))}set(t,e){return super.set(hC(this,t),e)}delete(t){return super.delete(fC(this,t))}};function zg({_intern:n,_key:t},e){let i=t(e);return n.has(i)?n.get(i):e}function hC({_intern:n,_key:t},e){let i=t(e);return n.has(i)?n.get(i):(n.set(i,e),e)}function fC({_intern:n,_key:t},e){let i=t(e);return n.has(i)&&(e=n.get(i),n.delete(i)),e}function dC(n){return n!==null&&typeof n=="object"?n.valueOf():n}function rp(n){return n}function Hg(n=qi){if(n===qi)return sp;if(typeof n!="function")throw new TypeError("compare is not a function");return(t,e)=>{let i=n(t,e);return i||i===0?i:(n(e,e)===0)-(n(t,t)===0)}}function sp(n,t){return(n==null||!(n>=n))-(t==null||!(t>=t))||(n<t?-1:n>t?1:0)}var Gg=Array.prototype,Wg=Gg.slice,hF=Gg.map;function xl(n){return()=>n}var pC=Math.sqrt(50),mC=Math.sqrt(10),xC=Math.sqrt(2);function vh(n,t,e){let i=(t-n)/Math.max(0,e),r=Math.floor(Math.log10(i)),s=i/Math.pow(10,r),o=s>=pC?10:s>=mC?5:s>=xC?2:1,a,l,c;return r<0?(c=Math.pow(10,-r)/o,a=Math.round(n*c),l=Math.round(t*c),a/c<n&&++a,l/c>t&&--l,c=-c):(c=Math.pow(10,r)*o,a=Math.round(n/c),l=Math.round(t/c),a*c<n&&++a,l*c>t&&--l),l<a&&.5<=e&&e<2?vh(n,t,e*2):[a,l,c]}function Oo(n,t,e){if(t=+t,n=+n,e=+e,!(e>0))return[];if(n===t)return[n];let i=t<n,[r,s,o]=i?vh(t,n,e):vh(n,t,e);if(!(s>=r))return[];let a=s-r+1,l=new Array(a);if(i)if(o<0)for(let c=0;c<a;++c)l[c]=(s-c)/-o;else for(let c=0;c<a;++c)l[c]=(s-c)*o;else if(o<0)for(let c=0;c<a;++c)l[c]=(r+c)/-o;else for(let c=0;c<a;++c)l[c]=(r+c)*o;return l}function Yi(n,t,e){return t=+t,n=+n,e=+e,vh(n,t,e)[2]}function op(n,t,e){t=+t,n=+n,e=+e;let i=t<n,r=i?Yi(t,n,e):Yi(n,t,e);return(i?-1:1)*(r<0?1/-r:r)}function ap(n,t,e){let i;for(;;){let r=Yi(n,t,e);if(r===i||r===0||!isFinite(r))return[n,t];r>0?(n=Math.floor(n/r)*r,t=Math.ceil(t/r)*r):r<0&&(n=Math.ceil(n*r)/r,t=Math.floor(t*r)/r),i=r}}function lp(n){return Math.max(1,Math.ceil(Math.log(ip(n))/Math.LN2)+1)}function Fo(){var n=rp,t=ml,e=lp;function i(r){Array.isArray(r)||(r=Array.from(r));var s,o=r.length,a,l,c=new Array(o);for(s=0;s<o;++s)c[s]=n(r[s],s,r);var h=t(c),u=h[0],f=h[1],p=e(c,u,f);if(!Array.isArray(p)){let P=f,S=+p;if(t===ml&&([u,f]=ap(u,f,S)),p=Oo(u,f,S),p[0]<=u&&(l=Yi(u,f,S)),p[p.length-1]>=f)if(P>=f&&t===ml){let D=Yi(u,f,S);isFinite(D)&&(D>0?f=(Math.floor(f/D)+1)*D:D<0&&(f=(Math.ceil(f*-D)+1)/-D))}else p.pop()}for(var m=p.length,b=0,v=m;p[b]<=u;)++b;for(;p[v-1]>f;)--v;(b||v<m)&&(p=p.slice(b,v),m=v-b);var g=new Array(m+1),y;for(s=0;s<=m;++s)y=g[s]=[],y.x0=s>0?p[s-1]:u,y.x1=s<m?p[s]:f;if(isFinite(l)){if(l>0)for(s=0;s<o;++s)(a=c[s])!=null&&u<=a&&a<=f&&g[Math.min(m,Math.floor((a-u)/l))].push(r[s]);else if(l<0){for(s=0;s<o;++s)if((a=c[s])!=null&&u<=a&&a<=f){let P=Math.floor((u-a)*l);g[Math.min(m,P+(p[P]<=a))].push(r[s])}}}else for(s=0;s<o;++s)(a=c[s])!=null&&u<=a&&a<=f&&g[pl(p,a,0,m)].push(r[s]);return g}return i.value=function(r){return arguments.length?(n=typeof r=="function"?r:xl(r),i):n},i.domain=function(r){return arguments.length?(t=typeof r=="function"?r:xl([r[0],r[1]]),i):t},i.thresholds=function(r){return arguments.length?(e=typeof r=="function"?r:xl(Array.isArray(r)?Wg.call(r):r),i):e},i}function $i(n,t){let e;if(t===void 0)for(let i of n)i!=null&&(e<i||e===void 0&&i>=i)&&(e=i);else{let i=-1;for(let r of n)(r=t(r,++i,n))!=null&&(e<r||e===void 0&&r>=r)&&(e=r)}return e}function Is(n,t){let e;if(t===void 0)for(let i of n)i!=null&&(e>i||e===void 0&&i>=i)&&(e=i);else{let i=-1;for(let r of n)(r=t(r,++i,n))!=null&&(e>r||e===void 0&&r>=r)&&(e=r)}return e}function yh(n,t,e=0,i=1/0,r){if(t=Math.floor(t),e=Math.floor(Math.max(0,e)),i=Math.floor(Math.min(n.length-1,i)),!(e<=t&&t<=i))return n;for(r=r===void 0?sp:Hg(r);i>e;){if(i-e>600){let l=i-e+1,c=t-e+1,h=Math.log(l),u=.5*Math.exp(2*h/3),f=.5*Math.sqrt(h*u*(l-u)/l)*(c-l/2<0?-1:1),p=Math.max(e,Math.floor(t-c*u/l+f)),m=Math.min(i,Math.floor(t+(l-c)*u/l+f));yh(n,t,p,m,r)}let s=n[t],o=e,a=i;for(gl(n,e,t),r(n[i],s)>0&&gl(n,e,i);o<a;){for(gl(n,o,a),++o,--a;r(n[o],s)<0;)++o;for(;r(n[a],s)>0;)--a}r(n[e],s)===0?gl(n,e,a):(++a,gl(n,a,i)),a<=t&&(e=a+1),t<=a&&(i=a-1)}return n}function gl(n,t,e){let i=n[t];n[t]=n[e],n[e]=i}function _l(n,t,e){if(n=Float64Array.from(Bg(n,e)),!(!(i=n.length)||isNaN(t=+t))){if(t<=0||i<2)return Is(n);if(t>=1)return $i(n);var i,r=(i-1)*t,s=Math.floor(r),o=$i(yh(n,s).subarray(0,s+1)),a=Is(n.subarray(s+1));return o+(a-o)*(r-s)}}function wh(n,t,e){n=+n,t=+t,e=(r=arguments.length)<2?(t=n,n=0,1):r<3?1:+e;for(var i=-1,r=Math.max(0,Math.ceil((t-n)/e))|0,s=new Array(r);++i<r;)s[i]=n+i*e;return s}function Xg(n){return n}var cp=1,up=2,hp=3,bl=4,qg=1e-6;function gC(n){return"translate("+n+",0)"}function _C(n){return"translate(0,"+n+")"}function bC(n){return t=>+n(t)}function vC(n,t){return t=Math.max(0,n.bandwidth()-t*2)/2,n.round()&&(t=Math.round(t)),e=>+n(e)+t}function yC(){return!this.__axis}function Yg(n,t){var e=[],i=null,r=null,s=6,o=6,a=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=n===cp||n===bl?-1:1,h=n===bl||n===up?"x":"y",u=n===cp||n===hp?gC:_C;function f(p){var m=i??(t.ticks?t.ticks.apply(t,e):t.domain()),b=r??(t.tickFormat?t.tickFormat.apply(t,e):Xg),v=Math.max(s,0)+a,g=t.range(),y=+g[0]+l,P=+g[g.length-1]+l,S=(t.bandwidth?vC:bC)(t.copy(),l),D=p.selection?p.selection():p,w=D.selectAll(".domain").data([null]),F=D.selectAll(".tick").data(m,t).order(),d=F.exit(),x=F.enter().append("g").attr("class","tick"),_=F.select("line"),M=F.select("text");w=w.merge(w.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),F=F.merge(x),_=_.merge(x.append("line").attr("stroke","currentColor").attr(h+"2",c*s)),M=M.merge(x.append("text").attr("fill","currentColor").attr(h,c*v).attr("dy",n===cp?"0em":n===hp?"0.71em":"0.32em")),p!==D&&(w=w.transition(p),F=F.transition(p),_=_.transition(p),M=M.transition(p),d=d.transition(p).attr("opacity",qg).attr("transform",function(E){return isFinite(E=S(E))?u(E+l):this.getAttribute("transform")}),x.attr("opacity",qg).attr("transform",function(E){var R=this.parentNode.__axis;return u((R&&isFinite(R=R(E))?R:S(E))+l)})),d.remove(),w.attr("d",n===bl||n===up?o?"M"+c*o+","+y+"H"+l+"V"+P+"H"+c*o:"M"+l+","+y+"V"+P:o?"M"+y+","+c*o+"V"+l+"H"+P+"V"+c*o:"M"+y+","+l+"H"+P),F.attr("opacity",1).attr("transform",function(E){return u(S(E)+l)}),_.attr(h+"2",c*s),M.attr(h,c*v).text(b),D.filter(yC).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor",n===up?"start":n===bl?"end":"middle"),D.each(function(){this.__axis=S})}return f.scale=function(p){return arguments.length?(t=p,f):t},f.ticks=function(){return e=Array.from(arguments),f},f.tickArguments=function(p){return arguments.length?(e=p==null?[]:Array.from(p),f):e.slice()},f.tickValues=function(p){return arguments.length?(i=p==null?null:Array.from(p),f):i&&i.slice()},f.tickFormat=function(p){return arguments.length?(r=p,f):r},f.tickSize=function(p){return arguments.length?(s=o=+p,f):s},f.tickSizeInner=function(p){return arguments.length?(s=+p,f):s},f.tickSizeOuter=function(p){return arguments.length?(o=+p,f):o},f.tickPadding=function(p){return arguments.length?(a=+p,f):a},f.offset=function(p){return arguments.length?(l=+p,f):l},f}function gr(n){return Yg(hp,n)}function _r(n){return Yg(bl,n)}var wC={value:()=>{}};function Zg(){for(var n=0,t=arguments.length,e={},i;n<t;++n){if(!(i=arguments[n]+"")||i in e||/[\s.]/.test(i))throw new Error("illegal type: "+i);e[i]=[]}return new Mh(e)}function Mh(n){this._=n}function MC(n,t){return n.trim().split(/^|\s+/).map(function(e){var i="",r=e.indexOf(".");if(r>=0&&(i=e.slice(r+1),e=e.slice(0,r)),e&&!t.hasOwnProperty(e))throw new Error("unknown type: "+e);return{type:e,name:i}})}Mh.prototype=Zg.prototype={constructor:Mh,on:function(n,t){var e=this._,i=MC(n+"",e),r,s=-1,o=i.length;if(arguments.length<2){for(;++s<o;)if((r=(n=i[s]).type)&&(r=SC(e[r],n.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++s<o;)if(r=(n=i[s]).type)e[r]=$g(e[r],n.name,t);else if(t==null)for(r in e)e[r]=$g(e[r],n.name,null);return this},copy:function(){var n={},t=this._;for(var e in t)n[e]=t[e].slice();return new Mh(n)},call:function(n,t){if((r=arguments.length-2)>0)for(var e=new Array(r),i=0,r,s;i<r;++i)e[i]=arguments[i+2];if(!this._.hasOwnProperty(n))throw new Error("unknown type: "+n);for(s=this._[n],i=0,r=s.length;i<r;++i)s[i].value.apply(t,e)},apply:function(n,t,e){if(!this._.hasOwnProperty(n))throw new Error("unknown type: "+n);for(var i=this._[n],r=0,s=i.length;r<s;++r)i[r].value.apply(t,e)}};function SC(n,t){for(var e=0,i=n.length,r;e<i;++e)if((r=n[e]).name===t)return r.value}function $g(n,t,e){for(var i=0,r=n.length;i<r;++i)if(n[i].name===t){n[i]=wC,n=n.slice(0,i).concat(n.slice(i+1));break}return e!=null&&n.push({name:t,value:e}),n}var fp=Zg;var Sh="http://www.w3.org/1999/xhtml",dp={svg:"http://www.w3.org/2000/svg",xhtml:Sh,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function br(n){var t=n+="",e=t.indexOf(":");return e>=0&&(t=n.slice(0,e))!=="xmlns"&&(n=n.slice(e+1)),dp.hasOwnProperty(t)?{space:dp[t],local:n}:n}function EC(n){return function(){var t=this.ownerDocument,e=this.namespaceURI;return e===Sh&&t.documentElement.namespaceURI===Sh?t.createElement(n):t.createElementNS(e,n)}}function TC(n){return function(){return this.ownerDocument.createElementNS(n.space,n.local)}}function Eh(n){var t=br(n);return(t.local?TC:EC)(t)}function AC(){}function Ds(n){return n==null?AC:function(){return this.querySelector(n)}}function jg(n){typeof n!="function"&&(n=Ds(n));for(var t=this._groups,e=t.length,i=new Array(e),r=0;r<e;++r)for(var s=t[r],o=s.length,a=i[r]=new Array(o),l,c,h=0;h<o;++h)(l=s[h])&&(c=n.call(l,l.__data__,h,s))&&("__data__"in l&&(c.__data__=l.__data__),a[h]=c);return new Oe(i,this._parents)}function pp(n){return n==null?[]:Array.isArray(n)?n:Array.from(n)}function CC(){return[]}function vl(n){return n==null?CC:function(){return this.querySelectorAll(n)}}function RC(n){return function(){return pp(n.apply(this,arguments))}}function Kg(n){typeof n=="function"?n=RC(n):n=vl(n);for(var t=this._groups,e=t.length,i=[],r=[],s=0;s<e;++s)for(var o=t[s],a=o.length,l,c=0;c<a;++c)(l=o[c])&&(i.push(n.call(l,l.__data__,c,o)),r.push(l));return new Oe(i,r)}function yl(n){return function(){return this.matches(n)}}function Th(n){return function(t){return t.matches(n)}}var PC=Array.prototype.find;function IC(n){return function(){return PC.call(this.children,n)}}function DC(){return this.firstElementChild}function Jg(n){return this.select(n==null?DC:IC(typeof n=="function"?n:Th(n)))}var LC=Array.prototype.filter;function NC(){return Array.from(this.children)}function UC(n){return function(){return LC.call(this.children,n)}}function Qg(n){return this.selectAll(n==null?NC:UC(typeof n=="function"?n:Th(n)))}function t_(n){typeof n!="function"&&(n=yl(n));for(var t=this._groups,e=t.length,i=new Array(e),r=0;r<e;++r)for(var s=t[r],o=s.length,a=i[r]=[],l,c=0;c<o;++c)(l=s[c])&&n.call(l,l.__data__,c,s)&&a.push(l);return new Oe(i,this._parents)}function Ah(n){return new Array(n.length)}function e_(){return new Oe(this._enter||this._groups.map(Ah),this._parents)}function wl(n,t){this.ownerDocument=n.ownerDocument,this.namespaceURI=n.namespaceURI,this._next=null,this._parent=n,this.__data__=t}wl.prototype={constructor:wl,appendChild:function(n){return this._parent.insertBefore(n,this._next)},insertBefore:function(n,t){return this._parent.insertBefore(n,t)},querySelector:function(n){return this._parent.querySelector(n)},querySelectorAll:function(n){return this._parent.querySelectorAll(n)}};function n_(n){return function(){return n}}function OC(n,t,e,i,r,s){for(var o=0,a,l=t.length,c=s.length;o<c;++o)(a=t[o])?(a.__data__=s[o],i[o]=a):e[o]=new wl(n,s[o]);for(;o<l;++o)(a=t[o])&&(r[o]=a)}function FC(n,t,e,i,r,s,o){var a,l,c=new Map,h=t.length,u=s.length,f=new Array(h),p;for(a=0;a<h;++a)(l=t[a])&&(f[a]=p=o.call(l,l.__data__,a,t)+"",c.has(p)?r[a]=l:c.set(p,l));for(a=0;a<u;++a)p=o.call(n,s[a],a,s)+"",(l=c.get(p))?(i[a]=l,l.__data__=s[a],c.delete(p)):e[a]=new wl(n,s[a]);for(a=0;a<h;++a)(l=t[a])&&c.get(f[a])===l&&(r[a]=l)}function BC(n){return n.__data__}function i_(n,t){if(!arguments.length)return Array.from(this,BC);var e=t?FC:OC,i=this._parents,r=this._groups;typeof n!="function"&&(n=n_(n));for(var s=r.length,o=new Array(s),a=new Array(s),l=new Array(s),c=0;c<s;++c){var h=i[c],u=r[c],f=u.length,p=kC(n.call(h,h&&h.__data__,c,i)),m=p.length,b=a[c]=new Array(m),v=o[c]=new Array(m),g=l[c]=new Array(f);e(h,u,b,v,g,p,t);for(var y=0,P=0,S,D;y<m;++y)if(S=b[y]){for(y>=P&&(P=y+1);!(D=v[P])&&++P<m;);S._next=D||null}}return o=new Oe(o,i),o._enter=a,o._exit=l,o}function kC(n){return typeof n=="object"&&"length"in n?n:Array.from(n)}function r_(){return new Oe(this._exit||this._groups.map(Ah),this._parents)}function s_(n,t,e){var i=this.enter(),r=this,s=this.exit();return typeof n=="function"?(i=n(i),i&&(i=i.selection())):i=i.append(n+""),t!=null&&(r=t(r),r&&(r=r.selection())),e==null?s.remove():e(s),i&&r?i.merge(r).order():r}function o_(n){for(var t=n.selection?n.selection():n,e=this._groups,i=t._groups,r=e.length,s=i.length,o=Math.min(r,s),a=new Array(r),l=0;l<o;++l)for(var c=e[l],h=i[l],u=c.length,f=a[l]=new Array(u),p,m=0;m<u;++m)(p=c[m]||h[m])&&(f[m]=p);for(;l<r;++l)a[l]=e[l];return new Oe(a,this._parents)}function a_(){for(var n=this._groups,t=-1,e=n.length;++t<e;)for(var i=n[t],r=i.length-1,s=i[r],o;--r>=0;)(o=i[r])&&(s&&o.compareDocumentPosition(s)^4&&s.parentNode.insertBefore(o,s),s=o);return this}function l_(n){n||(n=VC);function t(u,f){return u&&f?n(u.__data__,f.__data__):!u-!f}for(var e=this._groups,i=e.length,r=new Array(i),s=0;s<i;++s){for(var o=e[s],a=o.length,l=r[s]=new Array(a),c,h=0;h<a;++h)(c=o[h])&&(l[h]=c);l.sort(t)}return new Oe(r,this._parents).order()}function VC(n,t){return n<t?-1:n>t?1:n>=t?0:NaN}function c_(){var n=arguments[0];return arguments[0]=this,n.apply(null,arguments),this}function u_(){return Array.from(this)}function h_(){for(var n=this._groups,t=0,e=n.length;t<e;++t)for(var i=n[t],r=0,s=i.length;r<s;++r){var o=i[r];if(o)return o}return null}function f_(){let n=0;for(let t of this)++n;return n}function d_(){return!this.node()}function p_(n){for(var t=this._groups,e=0,i=t.length;e<i;++e)for(var r=t[e],s=0,o=r.length,a;s<o;++s)(a=r[s])&&n.call(a,a.__data__,s,r);return this}function zC(n){return function(){this.removeAttribute(n)}}function HC(n){return function(){this.removeAttributeNS(n.space,n.local)}}function GC(n,t){return function(){this.setAttribute(n,t)}}function WC(n,t){return function(){this.setAttributeNS(n.space,n.local,t)}}function XC(n,t){return function(){var e=t.apply(this,arguments);e==null?this.removeAttribute(n):this.setAttribute(n,e)}}function qC(n,t){return function(){var e=t.apply(this,arguments);e==null?this.removeAttributeNS(n.space,n.local):this.setAttributeNS(n.space,n.local,e)}}function m_(n,t){var e=br(n);if(arguments.length<2){var i=this.node();return e.local?i.getAttributeNS(e.space,e.local):i.getAttribute(e)}return this.each((t==null?e.local?HC:zC:typeof t=="function"?e.local?qC:XC:e.local?WC:GC)(e,t))}function Ch(n){return n.ownerDocument&&n.ownerDocument.defaultView||n.document&&n||n.defaultView}function YC(n){return function(){this.style.removeProperty(n)}}function $C(n,t,e){return function(){this.style.setProperty(n,t,e)}}function ZC(n,t,e){return function(){var i=t.apply(this,arguments);i==null?this.style.removeProperty(n):this.style.setProperty(n,i,e)}}function x_(n,t,e){return arguments.length>1?this.each((t==null?YC:typeof t=="function"?ZC:$C)(n,t,e??"")):Yr(this.node(),n)}function Yr(n,t){return n.style.getPropertyValue(t)||Ch(n).getComputedStyle(n,null).getPropertyValue(t)}function jC(n){return function(){delete this[n]}}function KC(n,t){return function(){this[n]=t}}function JC(n,t){return function(){var e=t.apply(this,arguments);e==null?delete this[n]:this[n]=e}}function g_(n,t){return arguments.length>1?this.each((t==null?jC:typeof t=="function"?JC:KC)(n,t)):this.node()[n]}function __(n){return n.trim().split(/^|\s+/)}function mp(n){return n.classList||new b_(n)}function b_(n){this._node=n,this._names=__(n.getAttribute("class")||"")}b_.prototype={add:function(n){var t=this._names.indexOf(n);t<0&&(this._names.push(n),this._node.setAttribute("class",this._names.join(" ")))},remove:function(n){var t=this._names.indexOf(n);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(n){return this._names.indexOf(n)>=0}};function v_(n,t){for(var e=mp(n),i=-1,r=t.length;++i<r;)e.add(t[i])}function y_(n,t){for(var e=mp(n),i=-1,r=t.length;++i<r;)e.remove(t[i])}function QC(n){return function(){v_(this,n)}}function tR(n){return function(){y_(this,n)}}function eR(n,t){return function(){(t.apply(this,arguments)?v_:y_)(this,n)}}function w_(n,t){var e=__(n+"");if(arguments.length<2){for(var i=mp(this.node()),r=-1,s=e.length;++r<s;)if(!i.contains(e[r]))return!1;return!0}return this.each((typeof t=="function"?eR:t?QC:tR)(e,t))}function nR(){this.textContent=""}function iR(n){return function(){this.textContent=n}}function rR(n){return function(){var t=n.apply(this,arguments);this.textContent=t??""}}function M_(n){return arguments.length?this.each(n==null?nR:(typeof n=="function"?rR:iR)(n)):this.node().textContent}function sR(){this.innerHTML=""}function oR(n){return function(){this.innerHTML=n}}function aR(n){return function(){var t=n.apply(this,arguments);this.innerHTML=t??""}}function S_(n){return arguments.length?this.each(n==null?sR:(typeof n=="function"?aR:oR)(n)):this.node().innerHTML}function lR(){this.nextSibling&&this.parentNode.appendChild(this)}function E_(){return this.each(lR)}function cR(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function T_(){return this.each(cR)}function A_(n){var t=typeof n=="function"?n:Eh(n);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function uR(){return null}function C_(n,t){var e=typeof n=="function"?n:Eh(n),i=t==null?uR:typeof t=="function"?t:Ds(t);return this.select(function(){return this.insertBefore(e.apply(this,arguments),i.apply(this,arguments)||null)})}function hR(){var n=this.parentNode;n&&n.removeChild(this)}function R_(){return this.each(hR)}function fR(){var n=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(n,this.nextSibling):n}function dR(){var n=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(n,this.nextSibling):n}function P_(n){return this.select(n?dR:fR)}function I_(n){return arguments.length?this.property("__data__",n):this.node().__data__}function pR(n){return function(t){n.call(this,t,this.__data__)}}function mR(n){return n.trim().split(/^|\s+/).map(function(t){var e="",i=t.indexOf(".");return i>=0&&(e=t.slice(i+1),t=t.slice(0,i)),{type:t,name:e}})}function xR(n){return function(){var t=this.__on;if(t){for(var e=0,i=-1,r=t.length,s;e<r;++e)s=t[e],(!n.type||s.type===n.type)&&s.name===n.name?this.removeEventListener(s.type,s.listener,s.options):t[++i]=s;++i?t.length=i:delete this.__on}}}function gR(n,t,e){return function(){var i=this.__on,r,s=pR(t);if(i){for(var o=0,a=i.length;o<a;++o)if((r=i[o]).type===n.type&&r.name===n.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=s,r.options=e),r.value=t;return}}this.addEventListener(n.type,s,e),r={type:n.type,name:n.name,value:t,listener:s,options:e},i?i.push(r):this.__on=[r]}}function D_(n,t,e){var i=mR(n+""),r,s=i.length,o;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,h;l<c;++l)for(r=0,h=a[l];r<s;++r)if((o=i[r]).type===h.type&&o.name===h.name)return h.value}return}for(a=t?gR:xR,r=0;r<s;++r)this.each(a(i[r],t,e));return this}function L_(n,t,e){var i=Ch(n),r=i.CustomEvent;typeof r=="function"?r=new r(t,e):(r=i.document.createEvent("Event"),e?(r.initEvent(t,e.bubbles,e.cancelable),r.detail=e.detail):r.initEvent(t,!1,!1)),n.dispatchEvent(r)}function _R(n,t){return function(){return L_(this,n,t)}}function bR(n,t){return function(){return L_(this,n,t.apply(this,arguments))}}function N_(n,t){return this.each((typeof t=="function"?bR:_R)(n,t))}function*U_(){for(var n=this._groups,t=0,e=n.length;t<e;++t)for(var i=n[t],r=0,s=i.length,o;r<s;++r)(o=i[r])&&(yield o)}var xp=[null];function Oe(n,t){this._groups=n,this._parents=t}function O_(){return new Oe([[document.documentElement]],xp)}function vR(){return this}Oe.prototype=O_.prototype={constructor:Oe,select:jg,selectAll:Kg,selectChild:Jg,selectChildren:Qg,filter:t_,data:i_,enter:e_,exit:r_,join:s_,merge:o_,selection:vR,order:a_,sort:l_,call:c_,nodes:u_,node:h_,size:f_,empty:d_,each:p_,attr:m_,style:x_,property:g_,classed:w_,text:M_,html:S_,raise:E_,lower:T_,append:A_,insert:C_,remove:R_,clone:P_,datum:I_,on:D_,dispatch:N_,[Symbol.iterator]:U_};var vr=O_;function sn(n){return typeof n=="string"?new Oe([[document.querySelector(n)]],[document.documentElement]):new Oe([[n]],xp)}function Rh(n,t,e){n.prototype=t.prototype=e,e.constructor=n}function gp(n,t){var e=Object.create(n.prototype);for(var i in t)e[i]=t[i];return e}function El(){}var Ml=.7,Dh=1/Ml,Bo="\\s*([+-]?\\d+)\\s*",Sl="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Zi="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",yR=/^#([0-9a-f]{3,8})$/,wR=new RegExp(`^rgb\\(${Bo},${Bo},${Bo}\\)$`),MR=new RegExp(`^rgb\\(${Zi},${Zi},${Zi}\\)$`),SR=new RegExp(`^rgba\\(${Bo},${Bo},${Bo},${Sl}\\)$`),ER=new RegExp(`^rgba\\(${Zi},${Zi},${Zi},${Sl}\\)$`),TR=new RegExp(`^hsl\\(${Sl},${Zi},${Zi}\\)$`),AR=new RegExp(`^hsla\\(${Sl},${Zi},${Zi},${Sl}\\)$`),F_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Rh(El,Ii,{copy(n){return Object.assign(new this.constructor,this,n)},displayable(){return this.rgb().displayable()},hex:B_,formatHex:B_,formatHex8:CR,formatHsl:RR,formatRgb:k_,toString:k_});function B_(){return this.rgb().formatHex()}function CR(){return this.rgb().formatHex8()}function RR(){return X_(this).formatHsl()}function k_(){return this.rgb().formatRgb()}function Ii(n){var t,e;return n=(n+"").trim().toLowerCase(),(t=yR.exec(n))?(e=t[1].length,t=parseInt(t[1],16),e===6?V_(t):e===3?new Nn(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):e===8?Ph(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):e===4?Ph(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=wR.exec(n))?new Nn(t[1],t[2],t[3],1):(t=MR.exec(n))?new Nn(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=SR.exec(n))?Ph(t[1],t[2],t[3],t[4]):(t=ER.exec(n))?Ph(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=TR.exec(n))?G_(t[1],t[2]/100,t[3]/100,1):(t=AR.exec(n))?G_(t[1],t[2]/100,t[3]/100,t[4]):F_.hasOwnProperty(n)?V_(F_[n]):n==="transparent"?new Nn(NaN,NaN,NaN,0):null}function V_(n){return new Nn(n>>16&255,n>>8&255,n&255,1)}function Ph(n,t,e,i){return i<=0&&(n=t=e=NaN),new Nn(n,t,e,i)}function PR(n){return n instanceof El||(n=Ii(n)),n?(n=n.rgb(),new Nn(n.r,n.g,n.b,n.opacity)):new Nn}function ko(n,t,e,i){return arguments.length===1?PR(n):new Nn(n,t,e,i??1)}function Nn(n,t,e,i){this.r=+n,this.g=+t,this.b=+e,this.opacity=+i}Rh(Nn,ko,gp(El,{brighter(n){return n=n==null?Dh:Math.pow(Dh,n),new Nn(this.r*n,this.g*n,this.b*n,this.opacity)},darker(n){return n=n==null?Ml:Math.pow(Ml,n),new Nn(this.r*n,this.g*n,this.b*n,this.opacity)},rgb(){return this},clamp(){return new Nn(Ns(this.r),Ns(this.g),Ns(this.b),Lh(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:z_,formatHex:z_,formatHex8:IR,formatRgb:H_,toString:H_}));function z_(){return`#${Ls(this.r)}${Ls(this.g)}${Ls(this.b)}`}function IR(){return`#${Ls(this.r)}${Ls(this.g)}${Ls(this.b)}${Ls((isNaN(this.opacity)?1:this.opacity)*255)}`}function H_(){let n=Lh(this.opacity);return`${n===1?"rgb(":"rgba("}${Ns(this.r)}, ${Ns(this.g)}, ${Ns(this.b)}${n===1?")":`, ${n})`}`}function Lh(n){return isNaN(n)?1:Math.max(0,Math.min(1,n))}function Ns(n){return Math.max(0,Math.min(255,Math.round(n)||0))}function Ls(n){return n=Ns(n),(n<16?"0":"")+n.toString(16)}function G_(n,t,e,i){return i<=0?n=t=e=NaN:e<=0||e>=1?n=t=NaN:t<=0&&(n=NaN),new Pi(n,t,e,i)}function X_(n){if(n instanceof Pi)return new Pi(n.h,n.s,n.l,n.opacity);if(n instanceof El||(n=Ii(n)),!n)return new Pi;if(n instanceof Pi)return n;n=n.rgb();var t=n.r/255,e=n.g/255,i=n.b/255,r=Math.min(t,e,i),s=Math.max(t,e,i),o=NaN,a=s-r,l=(s+r)/2;return a?(t===s?o=(e-i)/a+(e<i)*6:e===s?o=(i-t)/a+2:o=(t-e)/a+4,a/=l<.5?s+r:2-s-r,o*=60):a=l>0&&l<1?0:o,new Pi(o,a,l,n.opacity)}function q_(n,t,e,i){return arguments.length===1?X_(n):new Pi(n,t,e,i??1)}function Pi(n,t,e,i){this.h=+n,this.s=+t,this.l=+e,this.opacity=+i}Rh(Pi,q_,gp(El,{brighter(n){return n=n==null?Dh:Math.pow(Dh,n),new Pi(this.h,this.s,this.l*n,this.opacity)},darker(n){return n=n==null?Ml:Math.pow(Ml,n),new Pi(this.h,this.s,this.l*n,this.opacity)},rgb(){var n=this.h%360+(this.h<0)*360,t=isNaN(n)||isNaN(this.s)?0:this.s,e=this.l,i=e+(e<.5?e:1-e)*t,r=2*e-i;return new Nn(_p(n>=240?n-240:n+120,r,i),_p(n,r,i),_p(n<120?n+240:n-120,r,i),this.opacity)},clamp(){return new Pi(W_(this.h),Ih(this.s),Ih(this.l),Lh(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let n=Lh(this.opacity);return`${n===1?"hsl(":"hsla("}${W_(this.h)}, ${Ih(this.s)*100}%, ${Ih(this.l)*100}%${n===1?")":`, ${n})`}`}}));function W_(n){return n=(n||0)%360,n<0?n+360:n}function Ih(n){return Math.max(0,Math.min(1,n||0))}function _p(n,t,e){return(n<60?t+(e-t)*n/60:n<180?e:n<240?t+(e-t)*(240-n)/60:t)*255}function bp(n,t,e,i,r){var s=n*n,o=s*n;return((1-3*n+3*s-o)*t+(4-6*s+3*o)*e+(1+3*n+3*s-3*o)*i+o*r)/6}function Y_(n){var t=n.length-1;return function(e){var i=e<=0?e=0:e>=1?(e=1,t-1):Math.floor(e*t),r=n[i],s=n[i+1],o=i>0?n[i-1]:2*r-s,a=i<t-1?n[i+2]:2*s-r;return bp((e-i/t)*t,o,r,s,a)}}function $_(n){var t=n.length;return function(e){var i=Math.floor(((e%=1)<0?++e:e)*t),r=n[(i+t-1)%t],s=n[i%t],o=n[(i+1)%t],a=n[(i+2)%t];return bp((e-i/t)*t,r,s,o,a)}}var Tl=n=>()=>n;function DR(n,t){return function(e){return n+e*t}}function LR(n,t,e){return n=Math.pow(n,e),t=Math.pow(t,e)-n,e=1/e,function(i){return Math.pow(n+i*t,e)}}function Z_(n){return(n=+n)==1?Nh:function(t,e){return e-t?LR(t,e,n):Tl(isNaN(t)?e:t)}}function Nh(n,t){var e=t-n;return e?DR(n,e):Tl(isNaN(n)?t:n)}var Us=(function n(t){var e=Z_(t);function i(r,s){var o=e((r=ko(r)).r,(s=ko(s)).r),a=e(r.g,s.g),l=e(r.b,s.b),c=Nh(r.opacity,s.opacity);return function(h){return r.r=o(h),r.g=a(h),r.b=l(h),r.opacity=c(h),r+""}}return i.gamma=n,i})(1);function j_(n){return function(t){var e=t.length,i=new Array(e),r=new Array(e),s=new Array(e),o,a;for(o=0;o<e;++o)a=ko(t[o]),i[o]=a.r||0,r[o]=a.g||0,s[o]=a.b||0;return i=n(i),r=n(r),s=n(s),a.opacity=1,function(l){return a.r=i(l),a.g=r(l),a.b=s(l),a+""}}}var NR=j_(Y_),UR=j_($_);function K_(n,t){t||(t=[]);var e=n?Math.min(t.length,n.length):0,i=t.slice(),r;return function(s){for(r=0;r<e;++r)i[r]=n[r]*(1-s)+t[r]*s;return i}}function J_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Q_(n,t){var e=t?t.length:0,i=n?Math.min(e,n.length):0,r=new Array(i),s=new Array(e),o;for(o=0;o<i;++o)r[o]=Os(n[o],t[o]);for(;o<e;++o)s[o]=t[o];return function(a){for(o=0;o<i;++o)s[o]=r[o](a);return s}}function tb(n,t){var e=new Date;return n=+n,t=+t,function(i){return e.setTime(n*(1-i)+t*i),e}}function on(n,t){return n=+n,t=+t,function(e){return n*(1-e)+t*e}}function eb(n,t){var e={},i={},r;(n===null||typeof n!="object")&&(n={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in n?e[r]=Os(n[r],t[r]):i[r]=t[r];return function(s){for(r in e)i[r]=e[r](s);return i}}var yp=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,vp=new RegExp(yp.source,"g");function OR(n){return function(){return n}}function FR(n){return function(t){return n(t)+""}}function Al(n,t){var e=yp.lastIndex=vp.lastIndex=0,i,r,s,o=-1,a=[],l=[];for(n=n+"",t=t+"";(i=yp.exec(n))&&(r=vp.exec(t));)(s=r.index)>e&&(s=t.slice(e,s),a[o]?a[o]+=s:a[++o]=s),(i=i[0])===(r=r[0])?a[o]?a[o]+=r:a[++o]=r:(a[++o]=null,l.push({i:o,x:on(i,r)})),e=vp.lastIndex;return e<t.length&&(s=t.slice(e),a[o]?a[o]+=s:a[++o]=s),a.length<2?l[0]?FR(l[0].x):OR(t):(t=l.length,function(c){for(var h=0,u;h<t;++h)a[(u=l[h]).i]=u.x(c);return a.join("")})}function Os(n,t){var e=typeof t,i;return t==null||e==="boolean"?Tl(t):(e==="number"?on:e==="string"?(i=Ii(t))?(t=i,Us):Al:t instanceof Ii?Us:t instanceof Date?tb:J_(t)?K_:Array.isArray(t)?Q_:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?eb:on)(n,t)}function wp(n,t){return n=+n,t=+t,function(e){return Math.round(n*(1-e)+t*e)}}var nb=180/Math.PI,Uh={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Mp(n,t,e,i,r,s){var o,a,l;return(o=Math.sqrt(n*n+t*t))&&(n/=o,t/=o),(l=n*e+t*i)&&(e-=n*l,i-=t*l),(a=Math.sqrt(e*e+i*i))&&(e/=a,i/=a,l/=a),n*i<t*e&&(n=-n,t=-t,l=-l,o=-o),{translateX:r,translateY:s,rotate:Math.atan2(t,n)*nb,skewX:Math.atan(l)*nb,scaleX:o,scaleY:a}}var Oh;function ib(n){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(n+"");return t.isIdentity?Uh:Mp(t.a,t.b,t.c,t.d,t.e,t.f)}function rb(n){return n==null?Uh:(Oh||(Oh=document.createElementNS("http://www.w3.org/2000/svg","g")),Oh.setAttribute("transform",n),(n=Oh.transform.baseVal.consolidate())?(n=n.matrix,Mp(n.a,n.b,n.c,n.d,n.e,n.f)):Uh)}function sb(n,t,e,i){function r(c){return c.length?c.pop()+" ":""}function s(c,h,u,f,p,m){if(c!==u||h!==f){var b=p.push("translate(",null,t,null,e);m.push({i:b-4,x:on(c,u)},{i:b-2,x:on(h,f)})}else(u||f)&&p.push("translate("+u+t+f+e)}function o(c,h,u,f){c!==h?(c-h>180?h+=360:h-c>180&&(c+=360),f.push({i:u.push(r(u)+"rotate(",null,i)-2,x:on(c,h)})):h&&u.push(r(u)+"rotate("+h+i)}function a(c,h,u,f){c!==h?f.push({i:u.push(r(u)+"skewX(",null,i)-2,x:on(c,h)}):h&&u.push(r(u)+"skewX("+h+i)}function l(c,h,u,f,p,m){if(c!==u||h!==f){var b=p.push(r(p)+"scale(",null,",",null,")");m.push({i:b-4,x:on(c,u)},{i:b-2,x:on(h,f)})}else(u!==1||f!==1)&&p.push(r(p)+"scale("+u+","+f+")")}return function(c,h){var u=[],f=[];return c=n(c),h=n(h),s(c.translateX,c.translateY,h.translateX,h.translateY,u,f),o(c.rotate,h.rotate,u,f),a(c.skewX,h.skewX,u,f),l(c.scaleX,c.scaleY,h.scaleX,h.scaleY,u,f),c=h=null,function(p){for(var m=-1,b=f.length,v;++m<b;)u[(v=f[m]).i]=v.x(p);return u.join("")}}}var Sp=sb(ib,"px, ","px)","deg)"),Ep=sb(rb,", ",")",")");var Vo=0,Rl=0,Cl=0,ab=1e3,Fh,Pl,Bh=0,Fs=0,kh=0,Il=typeof performance=="object"&&performance.now?performance:Date,lb=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(n){setTimeout(n,17)};function Ll(){return Fs||(lb(BR),Fs=Il.now()+kh)}function BR(){Fs=0}function Dl(){this._call=this._time=this._next=null}Dl.prototype=Vh.prototype={constructor:Dl,restart:function(n,t,e){if(typeof n!="function")throw new TypeError("callback is not a function");e=(e==null?Ll():+e)+(t==null?0:+t),!this._next&&Pl!==this&&(Pl?Pl._next=this:Fh=this,Pl=this),this._call=n,this._time=e,Tp()},stop:function(){this._call&&(this._call=null,this._time=1/0,Tp())}};function Vh(n,t,e){var i=new Dl;return i.restart(n,t,e),i}function cb(){Ll(),++Vo;for(var n=Fh,t;n;)(t=Fs-n._time)>=0&&n._call.call(void 0,t),n=n._next;--Vo}function ob(){Fs=(Bh=Il.now())+kh,Vo=Rl=0;try{cb()}finally{Vo=0,VR(),Fs=0}}function kR(){var n=Il.now(),t=n-Bh;t>ab&&(kh-=t,Bh=n)}function VR(){for(var n,t=Fh,e,i=1/0;t;)t._call?(i>t._time&&(i=t._time),n=t,t=t._next):(e=t._next,t._next=null,t=n?n._next=e:Fh=e);Pl=n,Tp(i)}function Tp(n){if(!Vo){Rl&&(Rl=clearTimeout(Rl));var t=n-Fs;t>24?(n<1/0&&(Rl=setTimeout(ob,n-Il.now()-kh)),Cl&&(Cl=clearInterval(Cl))):(Cl||(Bh=Il.now(),Cl=setInterval(kR,ab)),Vo=1,lb(ob))}}function zh(n,t,e){var i=new Dl;return t=t==null?0:+t,i.restart(r=>{i.stop(),n(r+t)},t,e),i}var zR=fp("start","end","cancel","interrupt"),HR=[],fb=0,ub=1,Gh=2,Hh=3,hb=4,Wh=5,Nl=6;function $r(n,t,e,i,r,s){var o=n.__transition;if(!o)n.__transition={};else if(e in o)return;GR(n,e,{name:t,index:i,group:r,on:zR,tween:HR,time:s.time,delay:s.delay,duration:s.duration,ease:s.ease,timer:null,state:fb})}function Ul(n,t){var e=Ze(n,t);if(e.state>fb)throw new Error("too late; already scheduled");return e}function an(n,t){var e=Ze(n,t);if(e.state>Hh)throw new Error("too late; already running");return e}function Ze(n,t){var e=n.__transition;if(!e||!(e=e[t]))throw new Error("transition not found");return e}function GR(n,t,e){var i=n.__transition,r;i[t]=e,e.timer=Vh(s,0,e.time);function s(c){e.state=ub,e.timer.restart(o,e.delay,e.time),e.delay<=c&&o(c-e.delay)}function o(c){var h,u,f,p;if(e.state!==ub)return l();for(h in i)if(p=i[h],p.name===e.name){if(p.state===Hh)return zh(o);p.state===hb?(p.state=Nl,p.timer.stop(),p.on.call("interrupt",n,n.__data__,p.index,p.group),delete i[h]):+h<t&&(p.state=Nl,p.timer.stop(),p.on.call("cancel",n,n.__data__,p.index,p.group),delete i[h])}if(zh(function(){e.state===Hh&&(e.state=hb,e.timer.restart(a,e.delay,e.time),a(c))}),e.state=Gh,e.on.call("start",n,n.__data__,e.index,e.group),e.state===Gh){for(e.state=Hh,r=new Array(f=e.tween.length),h=0,u=-1;h<f;++h)(p=e.tween[h].value.call(n,n.__data__,e.index,e.group))&&(r[++u]=p);r.length=u+1}}function a(c){for(var h=c<e.duration?e.ease.call(null,c/e.duration):(e.timer.restart(l),e.state=Wh,1),u=-1,f=r.length;++u<f;)r[u].call(n,h);e.state===Wh&&(e.on.call("end",n,n.__data__,e.index,e.group),l())}function l(){e.state=Nl,e.timer.stop(),delete i[t];for(var c in i)return;delete n.__transition}}function Xh(n,t){var e=n.__transition,i,r,s=!0,o;if(e){t=t==null?null:t+"";for(o in e){if((i=e[o]).name!==t){s=!1;continue}r=i.state>Gh&&i.state<Wh,i.state=Nl,i.timer.stop(),i.on.call(r?"interrupt":"cancel",n,n.__data__,i.index,i.group),delete e[o]}s&&delete n.__transition}}function db(n){return this.each(function(){Xh(this,n)})}function WR(n,t){var e,i;return function(){var r=an(this,n),s=r.tween;if(s!==e){i=e=s;for(var o=0,a=i.length;o<a;++o)if(i[o].name===t){i=i.slice(),i.splice(o,1);break}}r.tween=i}}function XR(n,t,e){var i,r;if(typeof e!="function")throw new Error;return function(){var s=an(this,n),o=s.tween;if(o!==i){r=(i=o).slice();for(var a={name:t,value:e},l=0,c=r.length;l<c;++l)if(r[l].name===t){r[l]=a;break}l===c&&r.push(a)}s.tween=r}}function pb(n,t){var e=this._id;if(n+="",arguments.length<2){for(var i=Ze(this.node(),e).tween,r=0,s=i.length,o;r<s;++r)if((o=i[r]).name===n)return o.value;return null}return this.each((t==null?WR:XR)(e,n,t))}function zo(n,t,e){var i=n._id;return n.each(function(){var r=an(this,i);(r.value||(r.value={}))[t]=e.apply(this,arguments)}),function(r){return Ze(r,i).value[t]}}function qh(n,t){var e;return(typeof t=="number"?on:t instanceof Ii?Us:(e=Ii(t))?(t=e,Us):Al)(n,t)}function qR(n){return function(){this.removeAttribute(n)}}function YR(n){return function(){this.removeAttributeNS(n.space,n.local)}}function $R(n,t,e){var i,r=e+"",s;return function(){var o=this.getAttribute(n);return o===r?null:o===i?s:s=t(i=o,e)}}function ZR(n,t,e){var i,r=e+"",s;return function(){var o=this.getAttributeNS(n.space,n.local);return o===r?null:o===i?s:s=t(i=o,e)}}function jR(n,t,e){var i,r,s;return function(){var o,a=e(this),l;return a==null?void this.removeAttribute(n):(o=this.getAttribute(n),l=a+"",o===l?null:o===i&&l===r?s:(r=l,s=t(i=o,a)))}}function KR(n,t,e){var i,r,s;return function(){var o,a=e(this),l;return a==null?void this.removeAttributeNS(n.space,n.local):(o=this.getAttributeNS(n.space,n.local),l=a+"",o===l?null:o===i&&l===r?s:(r=l,s=t(i=o,a)))}}function mb(n,t){var e=br(n),i=e==="transform"?Ep:qh;return this.attrTween(n,typeof t=="function"?(e.local?KR:jR)(e,i,zo(this,"attr."+n,t)):t==null?(e.local?YR:qR)(e):(e.local?ZR:$R)(e,i,t))}function JR(n,t){return function(e){this.setAttribute(n,t.call(this,e))}}function QR(n,t){return function(e){this.setAttributeNS(n.space,n.local,t.call(this,e))}}function t3(n,t){var e,i;function r(){var s=t.apply(this,arguments);return s!==i&&(e=(i=s)&&QR(n,s)),e}return r._value=t,r}function e3(n,t){var e,i;function r(){var s=t.apply(this,arguments);return s!==i&&(e=(i=s)&&JR(n,s)),e}return r._value=t,r}function xb(n,t){var e="attr."+n;if(arguments.length<2)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;var i=br(n);return this.tween(e,(i.local?t3:e3)(i,t))}function n3(n,t){return function(){Ul(this,n).delay=+t.apply(this,arguments)}}function i3(n,t){return t=+t,function(){Ul(this,n).delay=t}}function gb(n){var t=this._id;return arguments.length?this.each((typeof n=="function"?n3:i3)(t,n)):Ze(this.node(),t).delay}function r3(n,t){return function(){an(this,n).duration=+t.apply(this,arguments)}}function s3(n,t){return t=+t,function(){an(this,n).duration=t}}function _b(n){var t=this._id;return arguments.length?this.each((typeof n=="function"?r3:s3)(t,n)):Ze(this.node(),t).duration}function o3(n,t){if(typeof t!="function")throw new Error;return function(){an(this,n).ease=t}}function bb(n){var t=this._id;return arguments.length?this.each(o3(t,n)):Ze(this.node(),t).ease}function a3(n,t){return function(){var e=t.apply(this,arguments);if(typeof e!="function")throw new Error;an(this,n).ease=e}}function vb(n){if(typeof n!="function")throw new Error;return this.each(a3(this._id,n))}function yb(n){typeof n!="function"&&(n=yl(n));for(var t=this._groups,e=t.length,i=new Array(e),r=0;r<e;++r)for(var s=t[r],o=s.length,a=i[r]=[],l,c=0;c<o;++c)(l=s[c])&&n.call(l,l.__data__,c,s)&&a.push(l);return new Tn(i,this._parents,this._name,this._id)}function wb(n){if(n._id!==this._id)throw new Error;for(var t=this._groups,e=n._groups,i=t.length,r=e.length,s=Math.min(i,r),o=new Array(i),a=0;a<s;++a)for(var l=t[a],c=e[a],h=l.length,u=o[a]=new Array(h),f,p=0;p<h;++p)(f=l[p]||c[p])&&(u[p]=f);for(;a<i;++a)o[a]=t[a];return new Tn(o,this._parents,this._name,this._id)}function l3(n){return(n+"").trim().split(/^|\s+/).every(function(t){var e=t.indexOf(".");return e>=0&&(t=t.slice(0,e)),!t||t==="start"})}function c3(n,t,e){var i,r,s=l3(t)?Ul:an;return function(){var o=s(this,n),a=o.on;a!==i&&(r=(i=a).copy()).on(t,e),o.on=r}}function Mb(n,t){var e=this._id;return arguments.length<2?Ze(this.node(),e).on.on(n):this.each(c3(e,n,t))}function u3(n){return function(){var t=this.parentNode;for(var e in this.__transition)if(+e!==n)return;t&&t.removeChild(this)}}function Sb(){return this.on("end.remove",u3(this._id))}function Eb(n){var t=this._name,e=this._id;typeof n!="function"&&(n=Ds(n));for(var i=this._groups,r=i.length,s=new Array(r),o=0;o<r;++o)for(var a=i[o],l=a.length,c=s[o]=new Array(l),h,u,f=0;f<l;++f)(h=a[f])&&(u=n.call(h,h.__data__,f,a))&&("__data__"in h&&(u.__data__=h.__data__),c[f]=u,$r(c[f],t,e,f,c,Ze(h,e)));return new Tn(s,this._parents,t,e)}function Tb(n){var t=this._name,e=this._id;typeof n!="function"&&(n=vl(n));for(var i=this._groups,r=i.length,s=[],o=[],a=0;a<r;++a)for(var l=i[a],c=l.length,h,u=0;u<c;++u)if(h=l[u]){for(var f=n.call(h,h.__data__,u,l),p,m=Ze(h,e),b=0,v=f.length;b<v;++b)(p=f[b])&&$r(p,t,e,b,f,m);s.push(f),o.push(h)}return new Tn(s,o,t,e)}var h3=vr.prototype.constructor;function Ab(){return new h3(this._groups,this._parents)}function f3(n,t){var e,i,r;return function(){var s=Yr(this,n),o=(this.style.removeProperty(n),Yr(this,n));return s===o?null:s===e&&o===i?r:r=t(e=s,i=o)}}function Cb(n){return function(){this.style.removeProperty(n)}}function d3(n,t,e){var i,r=e+"",s;return function(){var o=Yr(this,n);return o===r?null:o===i?s:s=t(i=o,e)}}function p3(n,t,e){var i,r,s;return function(){var o=Yr(this,n),a=e(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(n),Yr(this,n))),o===l?null:o===i&&l===r?s:(r=l,s=t(i=o,a))}}function m3(n,t){var e,i,r,s="style."+t,o="end."+s,a;return function(){var l=an(this,n),c=l.on,h=l.value[s]==null?a||(a=Cb(t)):void 0;(c!==e||r!==h)&&(i=(e=c).copy()).on(o,r=h),l.on=i}}function Rb(n,t,e){var i=(n+="")=="transform"?Sp:qh;return t==null?this.styleTween(n,f3(n,i)).on("end.style."+n,Cb(n)):typeof t=="function"?this.styleTween(n,p3(n,i,zo(this,"style."+n,t))).each(m3(this._id,n)):this.styleTween(n,d3(n,i,t),e).on("end.style."+n,null)}function x3(n,t,e){return function(i){this.style.setProperty(n,t.call(this,i),e)}}function g3(n,t,e){var i,r;function s(){var o=t.apply(this,arguments);return o!==r&&(i=(r=o)&&x3(n,o,e)),i}return s._value=t,s}function Pb(n,t,e){var i="style."+(n+="");if(arguments.length<2)return(i=this.tween(i))&&i._value;if(t==null)return this.tween(i,null);if(typeof t!="function")throw new Error;return this.tween(i,g3(n,t,e??""))}function _3(n){return function(){this.textContent=n}}function b3(n){return function(){var t=n(this);this.textContent=t??""}}function Ib(n){return this.tween("text",typeof n=="function"?b3(zo(this,"text",n)):_3(n==null?"":n+""))}function v3(n){return function(t){this.textContent=n.call(this,t)}}function y3(n){var t,e;function i(){var r=n.apply(this,arguments);return r!==e&&(t=(e=r)&&v3(r)),t}return i._value=n,i}function Db(n){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(n==null)return this.tween(t,null);if(typeof n!="function")throw new Error;return this.tween(t,y3(n))}function Lb(){for(var n=this._name,t=this._id,e=Yh(),i=this._groups,r=i.length,s=0;s<r;++s)for(var o=i[s],a=o.length,l,c=0;c<a;++c)if(l=o[c]){var h=Ze(l,t);$r(l,n,e,c,o,{time:h.time+h.delay+h.duration,delay:0,duration:h.duration,ease:h.ease})}return new Tn(i,this._parents,n,e)}function Nb(){var n,t,e=this,i=e._id,r=e.size();return new Promise(function(s,o){var a={value:o},l={value:function(){--r===0&&s()}};e.each(function(){var c=an(this,i),h=c.on;h!==n&&(t=(n=h).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(l)),c.on=t}),r===0&&s()})}var w3=0;function Tn(n,t,e,i){this._groups=n,this._parents=t,this._name=e,this._id=i}function Ub(n){return vr().transition(n)}function Yh(){return++w3}var yr=vr.prototype;Tn.prototype=Ub.prototype={constructor:Tn,select:Eb,selectAll:Tb,selectChild:yr.selectChild,selectChildren:yr.selectChildren,filter:yb,merge:wb,selection:Ab,transition:Lb,call:yr.call,nodes:yr.nodes,node:yr.node,size:yr.size,empty:yr.empty,each:yr.each,on:Mb,attr:mb,attrTween:xb,style:Rb,styleTween:Pb,text:Ib,textTween:Db,remove:Sb,tween:pb,delay:gb,duration:_b,ease:bb,easeVarying:vb,end:Nb,[Symbol.iterator]:yr[Symbol.iterator]};function $h(n){return((n*=2)<=1?n*n*n:(n-=2)*n*n+2)/2}var M3={time:null,delay:0,duration:250,ease:$h};function S3(n,t){for(var e;!(e=n.__transition)||!(e=e[t]);)if(!(n=n.parentNode))throw new Error(`transition ${t} not found`);return e}function Ob(n){var t,e;n instanceof Tn?(t=n._id,n=n._name):(t=Yh(),(e=M3).time=Ll(),n=n==null?null:n+"");for(var i=this._groups,r=i.length,s=0;s<r;++s)for(var o=i[s],a=o.length,l,c=0;c<a;++c)(l=o[c])&&$r(l,n,t,c,o,e||S3(l,t));return new Tn(i,this._parents,n,t)}vr.prototype.interrupt=db;vr.prototype.transition=Ob;var{abs:m5,max:x5,min:g5}=Math;function Fb(n){return[+n[0],+n[1]]}function E3(n){return[Fb(n[0]),Fb(n[1])]}var _5={name:"x",handles:["w","e"].map(Ap),input:function(n,t){return n==null?null:[[+n[0],t[0][1]],[+n[1],t[1][1]]]},output:function(n){return n&&[n[0][0],n[1][0]]}},b5={name:"y",handles:["n","s"].map(Ap),input:function(n,t){return n==null?null:[[t[0][0],+n[0]],[t[1][0],+n[1]]]},output:function(n){return n&&[n[0][1],n[1][1]]}},v5={name:"xy",handles:["n","w","e","s","nw","ne","sw","se"].map(Ap),input:function(n){return n==null?null:E3(n)},output:function(n){return n}};function Ap(n){return{type:n}}var Cp=Math.PI,Rp=2*Cp,Bs=1e-6,T3=Rp-Bs;function Bb(n){this._+=n[0];for(let t=1,e=n.length;t<e;++t)this._+=arguments[t]+n[t]}function A3(n){let t=Math.floor(n);if(!(t>=0))throw new Error(`invalid digits: ${n}`);if(t>15)return Bb;let e=10**t;return function(i){this._+=i[0];for(let r=1,s=i.length;r<s;++r)this._+=Math.round(arguments[r]*e)/e+i[r]}}var ks=class{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?Bb:A3(t)}moveTo(t,e){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+e}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,e){this._append`L${this._x1=+t},${this._y1=+e}`}quadraticCurveTo(t,e,i,r){this._append`Q${+t},${+e},${this._x1=+i},${this._y1=+r}`}bezierCurveTo(t,e,i,r,s,o){this._append`C${+t},${+e},${+i},${+r},${this._x1=+s},${this._y1=+o}`}arcTo(t,e,i,r,s){if(t=+t,e=+e,i=+i,r=+r,s=+s,s<0)throw new Error(`negative radius: ${s}`);let o=this._x1,a=this._y1,l=i-t,c=r-e,h=o-t,u=a-e,f=h*h+u*u;if(this._x1===null)this._append`M${this._x1=t},${this._y1=e}`;else if(f>Bs)if(!(Math.abs(u*l-c*h)>Bs)||!s)this._append`L${this._x1=t},${this._y1=e}`;else{let p=i-o,m=r-a,b=l*l+c*c,v=p*p+m*m,g=Math.sqrt(b),y=Math.sqrt(f),P=s*Math.tan((Cp-Math.acos((b+f-v)/(2*g*y)))/2),S=P/y,D=P/g;Math.abs(S-1)>Bs&&this._append`L${t+S*h},${e+S*u}`,this._append`A${s},${s},0,0,${+(u*p>h*m)},${this._x1=t+D*l},${this._y1=e+D*c}`}}arc(t,e,i,r,s,o){if(t=+t,e=+e,i=+i,o=!!o,i<0)throw new Error(`negative radius: ${i}`);let a=i*Math.cos(r),l=i*Math.sin(r),c=t+a,h=e+l,u=1^o,f=o?r-s:s-r;this._x1===null?this._append`M${c},${h}`:(Math.abs(this._x1-c)>Bs||Math.abs(this._y1-h)>Bs)&&this._append`L${c},${h}`,i&&(f<0&&(f=f%Rp+Rp),f>T3?this._append`A${i},${i},0,1,${u},${t-a},${e-l}A${i},${i},0,1,${u},${this._x1=c},${this._y1=h}`:f>Bs&&this._append`A${i},${i},0,${+(f>=Cp)},${u},${this._x1=t+i*Math.cos(s)},${this._y1=e+i*Math.sin(s)}`)}rect(t,e,i,r){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+e}h${i=+i}v${+r}h${-i}Z`}toString(){return this._}};function kb(){return new ks}kb.prototype=ks.prototype;function Vb(n){return Math.abs(n=Math.round(n))>=1e21?n.toLocaleString("en").replace(/,/g,""):n.toString(10)}function Vs(n,t){if(!isFinite(n)||n===0)return null;var e=(n=t?n.toExponential(t-1):n.toExponential()).indexOf("e"),i=n.slice(0,e);return[i.length>1?i[0]+i.slice(2):i,+n.slice(e+1)]}function ji(n){return n=Vs(Math.abs(n)),n?n[1]:NaN}function zb(n,t){return function(e,i){for(var r=e.length,s=[],o=0,a=n[0],l=0;r>0&&a>0&&(l+a+1>i&&(a=Math.max(1,i-l)),s.push(e.substring(r-=a,r+a)),!((l+=a+1)>i));)a=n[o=(o+1)%n.length];return s.reverse().join(t)}}function Hb(n){return function(t){return t.replace(/[0-9]/g,function(e){return n[+e]})}}var C3=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Zr(n){if(!(t=C3.exec(n)))throw new Error("invalid format: "+n);var t;return new Zh({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}Zr.prototype=Zh.prototype;function Zh(n){this.fill=n.fill===void 0?" ":n.fill+"",this.align=n.align===void 0?">":n.align+"",this.sign=n.sign===void 0?"-":n.sign+"",this.symbol=n.symbol===void 0?"":n.symbol+"",this.zero=!!n.zero,this.width=n.width===void 0?void 0:+n.width,this.comma=!!n.comma,this.precision=n.precision===void 0?void 0:+n.precision,this.trim=!!n.trim,this.type=n.type===void 0?"":n.type+""}Zh.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function Gb(n){t:for(var t=n.length,e=1,i=-1,r;e<t;++e)switch(n[e]){case".":i=r=e;break;case"0":i===0&&(i=e),r=e;break;default:if(!+n[e])break t;i>0&&(i=0);break}return i>0?n.slice(0,i)+n.slice(r+1):n}var Ol;function Wb(n,t){var e=Vs(n,t);if(!e)return Ol=void 0,n.toPrecision(t);var i=e[0],r=e[1],s=r-(Ol=Math.max(-8,Math.min(8,Math.floor(r/3)))*3)+1,o=i.length;return s===o?i:s>o?i+new Array(s-o+1).join("0"):s>0?i.slice(0,s)+"."+i.slice(s):"0."+new Array(1-s).join("0")+Vs(n,Math.max(0,t+s-1))[0]}function Pp(n,t){var e=Vs(n,t);if(!e)return n+"";var i=e[0],r=e[1];return r<0?"0."+new Array(-r).join("0")+i:i.length>r+1?i.slice(0,r+1)+"."+i.slice(r+1):i+new Array(r-i.length+2).join("0")}var Ip={"%":(n,t)=>(n*100).toFixed(t),b:n=>Math.round(n).toString(2),c:n=>n+"",d:Vb,e:(n,t)=>n.toExponential(t),f:(n,t)=>n.toFixed(t),g:(n,t)=>n.toPrecision(t),o:n=>Math.round(n).toString(8),p:(n,t)=>Pp(n*100,t),r:Pp,s:Wb,X:n=>Math.round(n).toString(16).toUpperCase(),x:n=>Math.round(n).toString(16)};function Dp(n){return n}var Xb=Array.prototype.map,qb=["y","z","a","f","p","n","\xB5","m","","k","M","G","T","P","E","Z","Y"];function Yb(n){var t=n.grouping===void 0||n.thousands===void 0?Dp:zb(Xb.call(n.grouping,Number),n.thousands+""),e=n.currency===void 0?"":n.currency[0]+"",i=n.currency===void 0?"":n.currency[1]+"",r=n.decimal===void 0?".":n.decimal+"",s=n.numerals===void 0?Dp:Hb(Xb.call(n.numerals,String)),o=n.percent===void 0?"%":n.percent+"",a=n.minus===void 0?"\u2212":n.minus+"",l=n.nan===void 0?"NaN":n.nan+"";function c(u,f){u=Zr(u);var p=u.fill,m=u.align,b=u.sign,v=u.symbol,g=u.zero,y=u.width,P=u.comma,S=u.precision,D=u.trim,w=u.type;w==="n"?(P=!0,w="g"):Ip[w]||(S===void 0&&(S=12),D=!0,w="g"),(g||p==="0"&&m==="=")&&(g=!0,p="0",m="=");var F=(f&&f.prefix!==void 0?f.prefix:"")+(v==="$"?e:v==="#"&&/[boxX]/.test(w)?"0"+w.toLowerCase():""),d=(v==="$"?i:/[%p]/.test(w)?o:"")+(f&&f.suffix!==void 0?f.suffix:""),x=Ip[w],_=/[defgprs%]/.test(w);S=S===void 0?6:/[gprs]/.test(w)?Math.max(1,Math.min(21,S)):Math.max(0,Math.min(20,S));function M(E){var R=F,L=d,I,N,O;if(w==="c")L=x(E)+L,E="";else{E=+E;var U=E<0||1/E<0;if(E=isNaN(E)?l:x(Math.abs(E),S),D&&(E=Gb(E)),U&&+E==0&&b!=="+"&&(U=!1),R=(U?b==="("?b:a:b==="-"||b==="("?"":b)+R,L=(w==="s"&&!isNaN(E)&&Ol!==void 0?qb[8+Ol/3]:"")+L+(U&&b==="("?")":""),_){for(I=-1,N=E.length;++I<N;)if(O=E.charCodeAt(I),48>O||O>57){L=(O===46?r+E.slice(I+1):E.slice(I))+L,E=E.slice(0,I);break}}}P&&!g&&(E=t(E,1/0));var z=R.length+E.length+L.length,X=z<y?new Array(y-z+1).join(p):"";switch(P&&g&&(E=t(X+E,X.length?y-L.length:1/0),X=""),m){case"<":E=R+E+L+X;break;case"=":E=R+X+E+L;break;case"^":E=X.slice(0,z=X.length>>1)+R+E+L+X.slice(z);break;default:E=X+R+E+L;break}return s(E)}return M.toString=function(){return u+""},M}function h(u,f){var p=Math.max(-8,Math.min(8,Math.floor(ji(f)/3)))*3,m=Math.pow(10,-p),b=c((u=Zr(u),u.type="f",u),{suffix:qb[8+p/3]});return function(v){return b(m*v)}}return{format:c,formatPrefix:h}}var jh,Kh,Jh;Lp({thousands:",",grouping:[3],currency:["$",""]});function Lp(n){return jh=Yb(n),Kh=jh.format,Jh=jh.formatPrefix,jh}function Np(n){return Math.max(0,-ji(Math.abs(n)))}function Up(n,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(ji(t)/3)))*3-ji(Math.abs(n)))}function Op(n,t){return n=Math.abs(n),t=Math.abs(t)-n,Math.max(0,ji(t)-ji(n))+1}function Ho(n,t){switch(arguments.length){case 0:break;case 1:this.range(n);break;default:this.range(t).domain(n);break}return this}var Fp=Symbol("implicit");function zs(){var n=new Uo,t=[],e=[],i=Fp;function r(s){let o=n.get(s);if(o===void 0){if(i!==Fp)return i;n.set(s,o=t.push(s)-1)}return e[o%e.length]}return r.domain=function(s){if(!arguments.length)return t.slice();t=[],n=new Uo;for(let o of s)n.has(o)||n.set(o,t.push(o)-1);return r},r.range=function(s){return arguments.length?(e=Array.from(s),r):e.slice()},r.unknown=function(s){return arguments.length?(i=s,r):i},r.copy=function(){return zs(t,e).unknown(i)},Ho.apply(r,arguments),r}function Fl(){var n=zs().unknown(void 0),t=n.domain,e=n.range,i=0,r=1,s,o,a=!1,l=0,c=0,h=.5;delete n.unknown;function u(){var f=t().length,p=r<i,m=p?r:i,b=p?i:r;s=(b-m)/Math.max(1,f-l+c*2),a&&(s=Math.floor(s)),m+=(b-m-s*(f-l))*h,o=s*(1-l),a&&(m=Math.round(m),o=Math.round(o));var v=wh(f).map(function(g){return m+s*g});return e(p?v.reverse():v)}return n.domain=function(f){return arguments.length?(t(f),u()):t()},n.range=function(f){return arguments.length?([i,r]=f,i=+i,r=+r,u()):[i,r]},n.rangeRound=function(f){return[i,r]=f,i=+i,r=+r,a=!0,u()},n.bandwidth=function(){return o},n.step=function(){return s},n.round=function(f){return arguments.length?(a=!!f,u()):a},n.padding=function(f){return arguments.length?(l=Math.min(1,c=+f),u()):l},n.paddingInner=function(f){return arguments.length?(l=Math.min(1,f),u()):l},n.paddingOuter=function(f){return arguments.length?(c=+f,u()):c},n.align=function(f){return arguments.length?(h=Math.max(0,Math.min(1,f)),u()):h},n.copy=function(){return Fl(t(),[i,r]).round(a).paddingInner(l).paddingOuter(c).align(h)},Ho.apply(u(),arguments)}function Bp(n){return function(){return n}}function kp(n){return+n}var $b=[0,1];function Go(n){return n}function Vp(n,t){return(t-=n=+n)?function(e){return(e-n)/t}:Bp(isNaN(t)?NaN:.5)}function R3(n,t){var e;return n>t&&(e=n,n=t,t=e),function(i){return Math.max(n,Math.min(t,i))}}function P3(n,t,e){var i=n[0],r=n[1],s=t[0],o=t[1];return r<i?(i=Vp(r,i),s=e(o,s)):(i=Vp(i,r),s=e(s,o)),function(a){return s(i(a))}}function I3(n,t,e){var i=Math.min(n.length,t.length)-1,r=new Array(i),s=new Array(i),o=-1;for(n[i]<n[0]&&(n=n.slice().reverse(),t=t.slice().reverse());++o<i;)r[o]=Vp(n[o],n[o+1]),s[o]=e(t[o],t[o+1]);return function(a){var l=pl(n,a,1,i)-1;return s[l](r[l](a))}}function Zb(n,t){return t.domain(n.domain()).range(n.range()).interpolate(n.interpolate()).clamp(n.clamp()).unknown(n.unknown())}function D3(){var n=$b,t=$b,e=Os,i,r,s,o=Go,a,l,c;function h(){var f=Math.min(n.length,t.length);return o!==Go&&(o=R3(n[0],n[f-1])),a=f>2?I3:P3,l=c=null,u}function u(f){return f==null||isNaN(f=+f)?s:(l||(l=a(n.map(i),t,e)))(i(o(f)))}return u.invert=function(f){return o(r((c||(c=a(t,n.map(i),on)))(f)))},u.domain=function(f){return arguments.length?(n=Array.from(f,kp),h()):n.slice()},u.range=function(f){return arguments.length?(t=Array.from(f),h()):t.slice()},u.rangeRound=function(f){return t=Array.from(f),e=wp,h()},u.clamp=function(f){return arguments.length?(o=f?!0:Go,h()):o!==Go},u.interpolate=function(f){return arguments.length?(e=f,h()):e},u.unknown=function(f){return arguments.length?(s=f,u):s},function(f,p){return i=f,r=p,h()}}function zp(){return D3()(Go,Go)}function Hp(n,t,e,i){var r=op(n,t,e),s;switch(i=Zr(i??",f"),i.type){case"s":{var o=Math.max(Math.abs(n),Math.abs(t));return i.precision==null&&!isNaN(s=Up(r,o))&&(i.precision=s),Jh(i,o)}case"":case"e":case"g":case"p":case"r":{i.precision==null&&!isNaN(s=Op(r,Math.max(Math.abs(n),Math.abs(t))))&&(i.precision=s-(i.type==="e"));break}case"f":case"%":{i.precision==null&&!isNaN(s=Np(r))&&(i.precision=s-(i.type==="%")*2);break}}return Kh(i)}function L3(n){var t=n.domain;return n.ticks=function(e){var i=t();return Oo(i[0],i[i.length-1],e??10)},n.tickFormat=function(e,i){var r=t();return Hp(r[0],r[r.length-1],e??10,i)},n.nice=function(e){e==null&&(e=10);var i=t(),r=0,s=i.length-1,o=i[r],a=i[s],l,c,h=10;for(a<o&&(c=o,o=a,a=c,c=r,r=s,s=c);h-- >0;){if(c=Yi(o,a,e),c===l)return i[r]=o,i[s]=a,t(i);if(c>0)o=Math.floor(o/c)*c,a=Math.ceil(a/c)*c;else if(c<0)o=Math.ceil(o*c)/c,a=Math.floor(a*c)/c;else break;l=c}return n},n}function Un(){var n=zp();return n.copy=function(){return Zb(n,Un())},Ho.apply(n,arguments),L3(n)}function jb(n){for(var t=n.length/6|0,e=new Array(t),i=0;i<t;)e[i]="#"+n.slice(i*6,++i*6);return e}var Gp=jb("7fc97fbeaed4fdc086ffff99386cb0f0027fbf5b17666666");function Ee(n){return function(){return n}}var Wp=Math.abs,ln=Math.atan2,jr=Math.cos,Kb=Math.max,Qh=Math.min,Di=Math.sin,Hs=Math.sqrt,An=1e-12,Wo=Math.PI,Bl=Wo/2,Xo=2*Wo;function Jb(n){return n>1?0:n<-1?Wo:Math.acos(n)}function Xp(n){return n>=1?Bl:n<=-1?-Bl:Math.asin(n)}function tf(n){let t=3;return n.digits=function(e){if(!arguments.length)return t;if(e==null)t=null;else{let i=Math.floor(e);if(!(i>=0))throw new RangeError(`invalid digits: ${e}`);t=i}return n},()=>new ks(t)}function N3(n){return n.innerRadius}function U3(n){return n.outerRadius}function O3(n){return n.startAngle}function F3(n){return n.endAngle}function B3(n){return n&&n.padAngle}function k3(n,t,e,i,r,s,o,a){var l=e-n,c=i-t,h=o-r,u=a-s,f=u*l-h*c;if(!(f*f<An))return f=(h*(t-s)-u*(n-r))/f,[n+f*l,t+f*c]}function ef(n,t,e,i,r,s,o){var a=n-e,l=t-i,c=(o?s:-s)/Hs(a*a+l*l),h=c*l,u=-c*a,f=n+h,p=t+u,m=e+h,b=i+u,v=(f+m)/2,g=(p+b)/2,y=m-f,P=b-p,S=y*y+P*P,D=r-s,w=f*b-m*p,F=(P<0?-1:1)*Hs(Kb(0,D*D*S-w*w)),d=(w*P-y*F)/S,x=(-w*y-P*F)/S,_=(w*P+y*F)/S,M=(-w*y+P*F)/S,E=d-v,R=x-g,L=_-v,I=M-g;return E*E+R*R>L*L+I*I&&(d=_,x=M),{cx:d,cy:x,x01:-h,y01:-u,x11:d*(r/D-1),y11:x*(r/D-1)}}function nf(){var n=N3,t=U3,e=Ee(0),i=null,r=O3,s=F3,o=B3,a=null,l=tf(c);function c(){var h,u,f=+n.apply(this,arguments),p=+t.apply(this,arguments),m=r.apply(this,arguments)-Bl,b=s.apply(this,arguments)-Bl,v=Wp(b-m),g=b>m;if(a||(a=h=l()),p<f&&(u=p,p=f,f=u),!(p>An))a.moveTo(0,0);else if(v>Xo-An)a.moveTo(p*jr(m),p*Di(m)),a.arc(0,0,p,m,b,!g),f>An&&(a.moveTo(f*jr(b),f*Di(b)),a.arc(0,0,f,b,m,g));else{var y=m,P=b,S=m,D=b,w=v,F=v,d=o.apply(this,arguments)/2,x=d>An&&(i?+i.apply(this,arguments):Hs(f*f+p*p)),_=Qh(Wp(p-f)/2,+e.apply(this,arguments)),M=_,E=_,R,L;if(x>An){var I=Xp(x/f*Di(d)),N=Xp(x/p*Di(d));(w-=I*2)>An?(I*=g?1:-1,S+=I,D-=I):(w=0,S=D=(m+b)/2),(F-=N*2)>An?(N*=g?1:-1,y+=N,P-=N):(F=0,y=P=(m+b)/2)}var O=p*jr(y),U=p*Di(y),z=f*jr(D),X=f*Di(D);if(_>An){var $=p*jr(P),tt=p*Di(P),it=f*jr(S),ht=f*Di(S),rt;if(v<Wo)if(rt=k3(O,U,it,ht,$,tt,z,X)){var q=O-rt[0],K=U-rt[1],ft=$-rt[0],lt=tt-rt[1],mt=1/Di(Jb((q*ft+K*lt)/(Hs(q*q+K*K)*Hs(ft*ft+lt*lt)))/2),pt=Hs(rt[0]*rt[0]+rt[1]*rt[1]);M=Qh(_,(f-pt)/(mt-1)),E=Qh(_,(p-pt)/(mt+1))}else M=E=0}F>An?E>An?(R=ef(it,ht,O,U,p,E,g),L=ef($,tt,z,X,p,E,g),a.moveTo(R.cx+R.x01,R.cy+R.y01),E<_?a.arc(R.cx,R.cy,E,ln(R.y01,R.x01),ln(L.y01,L.x01),!g):(a.arc(R.cx,R.cy,E,ln(R.y01,R.x01),ln(R.y11,R.x11),!g),a.arc(0,0,p,ln(R.cy+R.y11,R.cx+R.x11),ln(L.cy+L.y11,L.cx+L.x11),!g),a.arc(L.cx,L.cy,E,ln(L.y11,L.x11),ln(L.y01,L.x01),!g))):(a.moveTo(O,U),a.arc(0,0,p,y,P,!g)):a.moveTo(O,U),!(f>An)||!(w>An)?a.lineTo(z,X):M>An?(R=ef(z,X,$,tt,f,-M,g),L=ef(O,U,it,ht,f,-M,g),a.lineTo(R.cx+R.x01,R.cy+R.y01),M<_?a.arc(R.cx,R.cy,M,ln(R.y01,R.x01),ln(L.y01,L.x01),!g):(a.arc(R.cx,R.cy,M,ln(R.y01,R.x01),ln(R.y11,R.x11),!g),a.arc(0,0,f,ln(R.cy+R.y11,R.cx+R.x11),ln(L.cy+L.y11,L.cx+L.x11),g),a.arc(L.cx,L.cy,M,ln(L.y11,L.x11),ln(L.y01,L.x01),!g))):a.arc(0,0,f,D,S,g)}if(a.closePath(),h)return a=null,h+""||null}return c.centroid=function(){var h=(+n.apply(this,arguments)+ +t.apply(this,arguments))/2,u=(+r.apply(this,arguments)+ +s.apply(this,arguments))/2-Wo/2;return[jr(u)*h,Di(u)*h]},c.innerRadius=function(h){return arguments.length?(n=typeof h=="function"?h:Ee(+h),c):n},c.outerRadius=function(h){return arguments.length?(t=typeof h=="function"?h:Ee(+h),c):t},c.cornerRadius=function(h){return arguments.length?(e=typeof h=="function"?h:Ee(+h),c):e},c.padRadius=function(h){return arguments.length?(i=h==null?null:typeof h=="function"?h:Ee(+h),c):i},c.startAngle=function(h){return arguments.length?(r=typeof h=="function"?h:Ee(+h),c):r},c.endAngle=function(h){return arguments.length?(s=typeof h=="function"?h:Ee(+h),c):s},c.padAngle=function(h){return arguments.length?(o=typeof h=="function"?h:Ee(+h),c):o},c.context=function(h){return arguments.length?(a=h??null,c):a},c}var r8=Array.prototype.slice;function rf(n){return typeof n=="object"&&"length"in n?n:Array.from(n)}function Qb(n){this._context=n}Qb.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(n,t){switch(n=+n,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(n,t):this._context.moveTo(n,t);break;case 1:this._point=2;default:this._context.lineTo(n,t);break}}};function tv(n){return new Qb(n)}function ev(n){return n[0]}function nv(n){return n[1]}function sf(n,t){var e=Ee(!0),i=null,r=tv,s=null,o=tf(a);n=typeof n=="function"?n:n===void 0?ev:Ee(n),t=typeof t=="function"?t:t===void 0?nv:Ee(t);function a(l){var c,h=(l=rf(l)).length,u,f=!1,p;for(i==null&&(s=r(p=o())),c=0;c<=h;++c)!(c<h&&e(u=l[c],c,l))===f&&((f=!f)?s.lineStart():s.lineEnd()),f&&s.point(+n(u,c,l),+t(u,c,l));if(p)return s=null,p+""||null}return a.x=function(l){return arguments.length?(n=typeof l=="function"?l:Ee(+l),a):n},a.y=function(l){return arguments.length?(t=typeof l=="function"?l:Ee(+l),a):t},a.defined=function(l){return arguments.length?(e=typeof l=="function"?l:Ee(!!l),a):e},a.curve=function(l){return arguments.length?(r=l,i!=null&&(s=r(i)),a):r},a.context=function(l){return arguments.length?(l==null?i=s=null:s=r(i=l),a):i},a}function iv(n,t){return t<n?-1:t>n?1:t>=n?0:NaN}function rv(n){return n}function qp(){var n=rv,t=iv,e=null,i=Ee(0),r=Ee(Xo),s=Ee(0);function o(a){var l,c=(a=rf(a)).length,h,u,f=0,p=new Array(c),m=new Array(c),b=+i.apply(this,arguments),v=Math.min(Xo,Math.max(-Xo,r.apply(this,arguments)-b)),g,y=Math.min(Math.abs(v)/c,s.apply(this,arguments)),P=y*(v<0?-1:1),S;for(l=0;l<c;++l)(S=m[p[l]=l]=+n(a[l],l,a))>0&&(f+=S);for(t!=null?p.sort(function(D,w){return t(m[D],m[w])}):e!=null&&p.sort(function(D,w){return e(a[D],a[w])}),l=0,u=f?(v-c*P)/f:0;l<c;++l,b=g)h=p[l],S=m[h],g=b+(S>0?S*u:0)+P,m[h]={data:a[h],index:l,value:S,startAngle:b,endAngle:g,padAngle:y};return m}return o.value=function(a){return arguments.length?(n=typeof a=="function"?a:Ee(+a),o):n},o.sortValues=function(a){return arguments.length?(t=a,e=null,o):t},o.sort=function(a){return arguments.length?(e=a,t=null,o):e},o.startAngle=function(a){return arguments.length?(i=typeof a=="function"?a:Ee(+a),o):i},o.endAngle=function(a){return arguments.length?(r=typeof a=="function"?a:Ee(+a),o):r},o.padAngle=function(a){return arguments.length?(s=typeof a=="function"?a:Ee(+a),o):s},o}function sv(n,t,e){n._context.bezierCurveTo(n._x1+n._k*(n._x2-n._x0),n._y1+n._k*(n._y2-n._y0),n._x2+n._k*(n._x1-t),n._y2+n._k*(n._y1-e),n._x2,n._y2)}function ov(n,t){this._context=n,this._k=(1-t)/6}ov.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:sv(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(n,t){switch(n=+n,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(n,t):this._context.moveTo(n,t);break;case 1:this._point=2,this._x1=n,this._y1=t;break;case 2:this._point=3;default:sv(this,n,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=n,this._y0=this._y1,this._y1=this._y2,this._y2=t}};var Yp=(function n(t){function e(i){return new ov(i,t)}return e.tension=function(i){return n(+i)},e})(0);function Kr(n,t,e){this.k=n,this.x=t,this.y=e}Kr.prototype={constructor:Kr,scale:function(n){return n===1?this:new Kr(this.k*n,this.x,this.y)},translate:function(n,t){return n===0&t===0?this:new Kr(this.k,this.x+this.k*n,this.y+this.k*t)},apply:function(n){return[n[0]*this.k+this.x,n[1]*this.k+this.y]},applyX:function(n){return n*this.k+this.x},applyY:function(n){return n*this.k+this.y},invert:function(n){return[(n[0]-this.x)/this.k,(n[1]-this.y)/this.k]},invertX:function(n){return(n-this.x)/this.k},invertY:function(n){return(n-this.y)/this.k},rescaleX:function(n){return n.copy().domain(n.range().map(this.invertX,this).map(n.invert,n))},rescaleY:function(n){return n.copy().domain(n.range().map(this.invertY,this).map(n.invert,n))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var $p=new Kr(1,0,0);Zp.prototype=Kr.prototype;function Zp(n){for(;!n.__zoom;)if(!(n=n.parentNode))return $p;return n.__zoom}var jp={left:0,top:0,right:0,bottom:0};function ci(n){try{if(n===void 0)return jp;let t=n.split(" ").map(Number),e=t.length;return e===0?jp:{left:t[0%e],top:t[1%e],right:t[2%e],bottom:t[3%e]}}catch{return jp}}function ui(n,t){return{left:(n?.left??0)+(t?.left??0),top:(n?.top??0)+(t?.top??0),right:(n?.right??0)+(t?.right??0),bottom:(n?.bottom??0)+(t?.bottom??0)}}var On=class{constructor(t){this.className=t;this.id=t.split(" ").filter(e=>e!=="").join(".")}findDiv(){let t=sn("div."+this.id);return t.size()>0?t:sn("body").append("div").style("position","absolute").style("background","white").style("border","solid 1pt darkgrey").style("border-radius","4pt").style("padding","4pt").style("display","none").attr("class",this.className)}show(t,e,i){let r=this.findDiv();r.html(t),r.style("left",e.toString()+"px"),r.style("top",i.toString()+"px"),r.style("display",null)}hide(){sn("div."+this.id).style("display","none")}};function hi(n,t,e){n.append("text").attr("x",e.width/2).attr("y",e.height/2).style("text-anchor","middle").text(t)}function fi(n,t,e){let i=e??t.caption;i!==void 0&&n.append("text").attr("x",t.width/2).attr("y",16).style("text-anchor","middle").text(i)}function V3(n){return new Se(`Unexpected data for linear chart. ${n}

${z3}`)}var z3=`Valid chart data for a linear chart is 
  - a list of (number, number) pairs
  - a pair of number lists
  - a pair of number vectors
  - a vector
  - a list of numbers`;function of(n,t,e,i){let r=e?o=>o.convertUnit(e,n.unitContext):o=>o,s=i?o=>o.convertUnit(i,n.unitContext):o=>o;switch(t.kind){case"tuple":{if(t.length!==2)throw V3(`When the data is a tuple it must be a pair. Got a tuple of length ${t.length.toString()}.`);let o=t.get(0),a=t.get(1);if(o.kind==="matrix"&&a.kind==="matrix")return W3(r(o),s(a));if(o.kind==="list"&&a.kind==="list"){let l=o.get(0).kind,c=a.get(0).kind;if(l!=="matrix")throw new Error(`exptected a list of numbers in the pair's first list, but got a list of ${l}`);if(c!=="matrix")throw new Error(`exptected a list of numbers in the pair's second list, but got a list of ${c}`);return av(o.items.map(h=>r(h)),a.items.map(h=>s(h)))}throw new Error(`exptected a tuple of vectors or a tuple of number lists, but got a (${o.kind}, ${a.kind}) tuple`)}case"list":{if(t.length===0)return null;let o=t.get(0);if(o.kind==="matrix")return X3(t.items.map(a=>s(a)));if(o.kind==="tuple"){let a=t.items;return av(a.map(l=>l.get(0)),a.map(l=>l.get(1)))}throw new Error("exptected a list of numbers but got a list of "+o.kind)}case"matrix":return q3(t);default:throw new Error("exptected a vector or a list of numbers but got a "+t.kind)}}function H3(n){return new Se(`Unexpected data for band chart. ${n}

${G3}`)}var G3=`Valid chart data for a linear chart is 
  - a list of (number, number) pairs
  - a pair of number lists
  - a pair of number vectors
  - a vector
  - a list of numbers`;function qo(n,t,e,i){let r=i?s=>s.convertUnit(i,n.unitContext):s=>s;switch(t.kind){case"list":return Y3(t.items,e,r);case"matrix":return $3(r(t),e);default:throw H3("exptected a vector or a list of numbers but got a "+t.kind)}}function W3(n,t){let e=Math.min(n.shape.nrRows(),t.shape.nrRows());if(e===0)return null;{let i=[],r=n.getNum(0,0),s=n.getNum(0,0),o=t.getNum(0,0),a=t.getNum(0,0);for(let l=0;l<e;l++){let c=n.getNum(l,0),h=t.getNum(l,0),u=n.shape.rowCoordinates(l);i.push({x:c,y:h,coordinates:u}),r=Math.min(r,c),s=Math.max(s,c),o=Math.min(o,h),a=Math.max(a,h)}return{values:i,xUnit:n.shape.multiplier,yUnit:t.shape.multiplier,xLower:r,xUpper:s,yLower:o,yUpper:a}}}function av(n,t){let e=Math.min(n.length,t.length);if(e===0)return null;{let i=[],r=n,s=t,o=r[0].getNum(0,0),a=r[0].getNum(0,0),l=s[0].getNum(0,0),c=s[0].getNum(0,0);for(let h=0;h<e;h++){let u=r[h].getNum(0,0),f=s[h].getNum(0,0);i.push({x:u,y:f}),o=Math.min(o,u),a=Math.max(a,u),l=Math.min(l,f),c=Math.max(c,f)}return{values:i,xUnit:r[0].shape.multiplier,yUnit:s[0].shape.multiplier,xLower:o,xUpper:a,yLower:l,yUpper:c}}}function X3(n,t=!0){let e=[],i,r;for(let[s,o]of n.entries()){let a=o.getNum(0,0);(t||a!==0)&&(e.push({x:s,y:a}),(r===void 0||r<a)&&(r=a),(i===void 0||a<i)&&(i=a))}return{values:e,xLower:0,xUpper:n.length,yLower:i??0,yUpper:r??1,xUnit:ae.ONE,yUnit:n[0].getUnit(0,0)}}function q3(n,t=!0){let e=[],i,r,s=n.numbers,o=n.shape;for(let a=0;a<s.length;a++){let c=It(s,a,0)*1;(t||c!==0)&&(e.push({x:a,y:c,coordinates:o.rowCoordinates(a)}),(r===void 0||r<c)&&(r=c),(i===void 0||c<i)&&(i=c))}return{values:e,xLower:0,xUpper:s.length,yLower:i??0,yUpper:r??1,xUnit:ae.ONE,yUnit:o.unitAt(0,0)}}function Y3(n,t,e){let i=[],r,s;if(n.length===0)return null;let o=n[0];if(o.kind==="matrix"){for(let[a,l]of n.entries()){let c=e(l),h=It(c.numbers,0,0);(t||h!==0)&&(i.push({value:h,label:a.toString()}),(s===void 0||s<h)&&(s=h),(r===void 0||h<r)&&(r=h))}return{entries:i,unit:e(o).getUnit(0,0),max:s??0,min:r??0,label:""}}else if(o.kind==="tuple"){for(let[a,l]of n.entries()){let c=l.items;if(c[1].kind!=="matrix")throw new Error(`Second tuple element for chart data must be a matrix, not a ${c[1].kind}`);let h=e(c[1]),u=It(h.numbers,0,0);if(t||u!==0){let f=(a+1).toString();c[0].kind==="coordinates"?f=c[0].shortText():c[0].kind==="string"&&(f=c[0].value),i.push({value:u,label:f}),(s===void 0||s<u)&&(s=u),(r===void 0||u<r)&&(r=u)}}return{entries:i,unit:e(o.get(1)).getUnit(0,0),max:s??0,min:r??0,label:""}}else throw new Error("exptected a list of numbers but got a list of "+o.kind)}function $3(n,t){let e=n.numbers,i=n.shape,r=n.shape.nrRows(),s=[],o,a;for(let l=0;l<r;l++){let c=It(e,l,0),h=i.rowCoordinates(l);(t||c!==0)&&(s.push({value:c,label:h.shortText(),coordinates:h}),(a===void 0||a<c)&&(a=c),(o===void 0||c<o)&&(o=c))}return{entries:s,unit:n.getUnit(0,0),max:a??0,min:o??0,label:i.rowHeader()}}var Z3={left:48,top:32,right:16,bottom:64},j3={width:640,height:360,zeros:!0,convert:!0,decimals:2,padding:.05,tooltipOffset:{dx:16,dy:-64}};function K3(n){let{number:t,label:e,options:i}=n.detail;alert(`${i.caption??"Bar chart"}

 Value for ${e} is ${t.toText()}`)}function J3(n){let{number:t,label:e,options:i}=n.detail;return`${e}: ${t.toFixed(i.decimals)}`}var Yo=class{constructor(t,e,i){this.data=t;this.context=e;this.clickHandler=K3;this.tooltipText=J3;this.options={...j3,...i}}draw(t){let e=this.options.unit!==void 0&&this.options.unit!==""?ye(this.options.unit):void 0,i=qo(this.context,this.data,this.options.zeros,e);for(;t.firstChild;)t.firstChild.remove();let r=sn(t).append("svg").attr("width",this.options.width).attr("height",this.options.height);if(i===null)hi(r,"No data",this.options);else{let s=r.append("g"),o=ui(Z3,ci(this.options.margin));s.attr("transform",`translate(${o.left.toString()},${o.top.toString()})`),Q3(s,i,o,this.options,this.clickHandler,this.tooltipText)}fi(r,this.options)}};function Q3(n,t,e,i,r,s){let o=i.width-e.left-e.right,a=i.height-e.top-e.bottom,l=Math.min(0,i.ylower??Is(t.entries,function(D){return D.value})),c=Math.max(0,i.yupper??$i(t.entries,function(D){return D.value})),h=Fl();h.range([0,o]).padding(i.padding).domain(t.entries.map(function(D){return D.label}));let u=Un();u.range([a,0]).domain([l,c]);let f=gr(h),p=_r(u);p.ticks(5);let m=n.append("g").attr("transform",`translate(0,${a.toString()})`).attr("shape-rendering","crispEdges"),b=0;m.append("g").call(f).selectAll("text").attr("transform",function(D){return`rotate(${b.toString()})`});let v=i.xlabel??t.label;n.append("text").attr("x",o/2).attr("y",a+e.bottom).style("text-anchor","middle").text(v);let g=n.append("g").attr("class","y axis");g.append("g").call(p);let y=new On("pacioli tooltip bar-chart");n.selectAll(".bar").data(t.entries).enter().append("rect").attr("class","bar").attr("x",D=>h(D.label)??0).attr("width",h.bandwidth()).attr("y",D=>Math.min(u(0),u(D.value))).attr("height",D=>Math.abs(u(0)-u(D.value))).on("click",(D,w)=>{if(r){y.hide();let F=new CustomEvent("onclick",{detail:{number:jt.fromNumber(w.value,t.unit),label:w.label,options:i}});setTimeout(()=>{r(F)},0)}}).on("mouseover",(D,w)=>{if(s){let F=new CustomEvent("tooltip",{detail:{number:jt.fromNumber(w.value,t.unit),label:w.label,options:i}});y.show(s(F),D.pageX+i.tooltipOffset.dx,D.pageY+i.tooltipOffset.dy)}}).on("mouseout",()=>{y.hide()});let P=i.ylabel===void 0?"":`${i.ylabel} `,S=`[${t.unit.toText()}]`;g.append("text").attr("x",-16).attr("y",-16).style("text-anchor","start").text(P+S)}var t2={left:64,top:32,right:16,bottom:40},e2={width:640,height:360,decimals:2,xlabel:"x",ylabel:"y",rotate:!1,smooth:!1,zeros:!0,convert:!0,tooltipOffset:{dx:16,dy:-64}},$o=class{constructor(t,e,i){this.data=t;this.context=e;this.clickHandler=n2;this.tooltipText=i2;this.options={...e2,...i}}draw(t){let e=this.options.unit!==void 0&&this.options.unit!==""?ye(this.options.unit):void 0,i=this.options.xunit!==void 0&&this.options.xunit!==""?ye(this.options.xunit):void 0,r=this.options.yunit!==void 0&&this.options.yunit!==""?ye(this.options.yunit):void 0,s=of(this.context,this.data,i||e,r||e);for(;t.firstChild;)t.firstChild.remove();let o=ui(t2,ci(this.options.margin)),a=this.options.width-o.left-o.right,l=this.options.height-o.top-o.bottom,c=sn(t).append("svg").attr("width",a+o.left+o.right).attr("height",l+o.top+o.bottom).attr("class","pacioli chart line-chart");if(s===null)hi(c,"No data",this.options);else{let h=c.append("g").attr("width",a).attr("height",l).attr("transform",`translate(${o.left.toString()},${o.top.toString()})`);r2(h,s,a,l,this.options,this.clickHandler,this.tooltipText)}fi(c,this.options)}};function n2(n){let{label:t,number:e,options:i}=n.detail;alert(`${i.xlabel} = ${t.toText()}
${i.ylabel} = ${e.toText()}`)}function i2(n){let{label:t,number:e,options:i}=n.detail;return`${i.xlabel} = ${t.toFixed(i.decimals)} <br> ${i.ylabel} = ${e.toFixed(i.decimals)}`}function r2(n,t,e,i,r,s,o){let a=r.ylower??t.yLower,l=r.yupper??t.yUpper,c=t.xLower,h=t.xUpper,u=Un([c,h],[0,e]),f=Un([a,l],[i,0]),p=gr(u).tickSize(-i),m=n.append("g").attr("class","x axis").attr("transform",`translate(0,${i.toString()})`);m.append("g").call(p),r.rotate===!0?m.selectAll("text").style("text-anchor","end").attr("transform","rotate(-45)"):m.selectAll("text").attr("transform","translate(0, 5)"),m.append("text").attr("x",e).attr("y",24).attr("dy","0.71em").style("text-anchor","end").text(`${r.xlabel} [${t.xUnit.toText()}] (n=${t.values.length.toString()})`);let b=_r(f).ticks(r.yticks),v=n.append("g").attr("class","y axis").attr("transform","translate(0,0)");v.append("g").call(b),v.append("text").attr("x",-16).attr("y",-16).style("text-anchor","begin").text(F=>r.ylabel+" ["+t.yUnit.toText()+"]");let g=r.norm;if(g!==void 0){let F=sf().x(([d,x])=>u(d)||0).y(function(d){return f(g)});n.append("path").attr("d",F(t.values.map((d,x)=>[x,d.y]))).attr("class","").attr("stroke","green")}let y=sf().x(([F,d])=>u(F)).y(([F,d])=>f(d));r.smooth===!0&&y.curve(Yp),n.append("path").attr("d",y(t.values.map(F=>[F.x,F.y]))).attr("class","data");let P=n.append("circle").attr("r",3).style("display","none").style("fill","grey"),S=new On("pacioli tooltip line-chart"),D=t.xUpper-t.xLower,w=D===0?0:e/D;n.selectAll(".hitbox").data(t.values).enter().append("rect").attr("x",F=>(F.x-0)*w).attr("y",0).attr("width",w-1).attr("height",i).style("fill","none").style("pointer-events","all").on("click",(F,d)=>{if(s){S.hide(),P.style("display","none");let x=new CustomEvent("onclick",{detail:{number:jt.fromNumber(d.y,t.yUnit),label:jt.fromNumber(d.x,t.xUnit),options:r}});setTimeout(()=>{s(x)},0)}}).on("mouseover",(F,d)=>{o&&(S.show(o(new CustomEvent("tooltip",{detail:{number:jt.fromNumber(d.y,t.yUnit),label:jt.fromNumber(d.x,t.xUnit),options:r}})),F.pageX+r.tooltipOffset.dx,F.pageY+r.tooltipOffset.dy),P.attr("cx",(d.x-0)*w),P.attr("cy",f(d.y)),P.style("display",null))}).on("mouseout",()=>{S.hide(),P.style("display","none")})}var s2={left:8,top:8,right:8,bottom:8},o2={width:640,height:360,radius:128,label:"",labelOffset:.5,decimals:2,zeros:!1,convert:!0,tooltipOffset:{dx:16,dy:-64}};function a2(n){let{number:t,label:e,options:i,fraction:r}=n.detail,s=t.toFixed(i.decimals),o=(r*100).toFixed(0),a=i.label===void 0||i.label===""?"Value":`${i.label}: value`;alert(`${a} for ${e} is ${s} (${o}%)`)}function l2(n){let{number:t,label:e,options:i,fraction:r}=n.detail;return`${e}: ${t.toFixed(i.decimals)} (${(r*100).toFixed(0)}%)`}var Zo=class{constructor(t,e,i){this.data=t;this.context=e;this.clickHandler=a2;this.tooltipText=l2;this.options={...o2,...i}}draw(t){let e=this.options.unit!==void 0&&this.options.unit!==""?ye(this.options.unit):void 0,i=qo(this.context,this.data,this.options.zeros,e);for(;t.firstChild;)t.firstChild.remove();let r=ui(s2,ci(this.options.margin)),s=this.options.width-r.left-r.right,o=this.options.height-r.top-r.bottom,a=sn(t).append("svg").attr("class","pacioli chart pie-chart").attr("width",this.options.width).attr("height",this.options.height);if(i===null)hi(a,"No data",this.options);else{let l=a.append("g").attr("transform",`translate(${r.left.toString()},${r.top.toString()})`);c2(l,i,s,o,this.options,this.clickHandler,this.tooltipText)}fi(a,this.options)}};function c2(n,t,e,i,r,s,o){n.attr("transform",`translate(${(e/2).toString()},${(i/2).toString()})`);let l=Math.min(e,i)/4,c=l*1.4,h=t.entries.reduce((P,S)=>P+S.value,0),u=n.append("g"),f=zs().domain(t.entries.map(P=>P.label)).range(Gp),m=qp().sort(null).value(P=>P.value)(t.entries.map(P=>({name:P.label,value:P.value}))),b=nf().innerRadius(0).outerRadius(l),v=nf().innerRadius(c).outerRadius(c),g=new On("pacioli tooltip pie-chart");u.selectAll(null).data(m).enter().append("path").attr("class","slice").attr("fill",P=>f(P.data.name)).attr("d",b).on("click",(P,S)=>{if(s){let D=S.data;g.hide(),setTimeout(()=>{let w=new CustomEvent("onclick",{detail:{number:jt.fromNumber(D.value,t.unit),label:D.name,fraction:D.value/h,options:r}});s(w)},0)}}).on("mouseover",(P,S)=>{if(o){let D=new CustomEvent("tooltip",{detail:{number:jt.fromNumber(S.data.value,t.unit),label:S.data.name,fraction:S.data.value/h,options:r}});g.show(o(D),P.pageX+r.tooltipOffset.dx,P.pageY+r.tooltipOffset.dy)}}).on("mouseout",()=>{g.hide()}),u.selectAll("text").data(m).enter().append("text").style("text-anchor","middle").style("alignment-baseline","middle").attr("transform",P=>`translate(${v.centroid(P).toString()})`).append("tspan").attr("y","-0.6em").attr("x",0).text(P=>P.data.name)}var u2={left:48,top:32,right:24,bottom:48},h2={width:640,height:360,xlabel:"x",ylabel:"y",radius:5,trendline:!1,decimals:2,convert:!0,tooltipOffset:{dx:16,dy:-64}},jo=class{constructor(t,e,i){this.data=t;this.context=e;this.clickHandler=d2;this.tooltipText=f2;this.options={...h2,...i}}draw(t){let e=of(this.context,this.data,this.options.convert&&this.options.xunit!==void 0?ye(this.options.xunit):void 0,this.options.convert&&this.options.yunit!==void 0?ye(this.options.yunit):void 0),i=ui(u2,ci(this.options.margin)),r=this.options.width-i.left-i.right,s=this.options.height-i.top-i.bottom;for(;t.firstChild;)t.firstChild.remove();let o=sn(t).append("svg").attr("width",r+i.left+i.right).attr("height",s+i.top+i.bottom).attr("class","pacioli chart scatter-plot");if(e===null)hi(o,"No data",this.options);else{let a=o.append("g").attr("transform",`translate(${i.left.toString()},${i.top.toString()})`);p2(a,e,r,s,this.options,this.clickHandler,this.tooltipText)}fi(o,this.options)}};function f2(n){let{x:t,y:e,options:i,element:r}=n.detail,s=t.toFixed(i.decimals),o=e.toFixed(i.decimals);return`${r?`${r.names.join(",")}:<br>`:""}${i.xlabel} = ${s}
      <br>
      ${i.ylabel} = ${o}`}function d2(n){let{x:t,y:e,options:i,element:r}=n.detail,s=t.toText(),o=e.toText(),a=r?`${r.names.join(",")}
`:"";alert(`${a}${i.xlabel} = ${s}
${i.ylabel} = ${o}`)}function p2(n,t,e,i,r,s,o){let a=t.xUnit,l=t.yUnit,c=t.values,h=r.xlower??t.xLower,u=r.xupper??t.xUpper,f=r.ylower??t.yLower,p=r.yupper??t.yUpper,m=Un().domain([h,u]).range([0,e]),b=Un().domain([f,p]).range([i,0]),v=gr(m).ticks(r.xticks),g=_r(b).ticks(r.yticks),y=n.append("g").attr("transform",`translate(0,${i.toString()})`).attr("class","x axis");y.append("g").call(v);let P=r.xlabel;y.append("text").attr("x",e).attr("y",32).style("text-anchor","end").text(`${P} [${a.toText()}] (n=${c.length.toString()})`);let S=r.ylabel,D=n.append("g").attr("class","y axis");D.append("g").call(g),D.append("text").attr("x",-16).attr("y",-16).text(S+" ["+l.toText()+"]");let w=new On("pacioli tooltip scatter-plot");if(n.selectAll(null).data(c).enter().append("circle").attr("class","dot").attr("r",r.radius).attr("cx",function(F){return m(F.x)}).attr("cy",function(F){return b(F.y)}).on("click",(F,d)=>{w.hide(),s&&setTimeout(()=>{let x=new CustomEvent("onclick",{detail:{x:jt.fromNumber(d.x,a),y:jt.fromNumber(d.y,l),options:r,element:d.coordinates}});s(x)},0)}).on("mouseover",(F,d)=>{o&&w.show(o(new CustomEvent("tooltip",{detail:{x:jt.fromNumber(d.x,a),y:jt.fromNumber(d.y,l),options:r,element:d.coordinates}})),F.pageX+r.tooltipOffset.dx,F.pageY+r.tooltipOffset.dy)}).on("mouseout",()=>{w.hide()}),r.trendline&&c.length>0){let F=[],d=[],x=c[0].x,_=c[0].y;for(let N of c){let O=N.x,U=N.y;F.push(O),d.push(U),x<O&&(x=O),O<_&&(_=O)}let M=m2(F,d),E=_,R=E*M.slope+M.intercept,L=x,I=L*M.slope+M.intercept;n.append("line").attr("x1",m(E)).attr("y1",b(R)).attr("x2",m(L)).attr("y2",b(I)).attr("stroke","#ccc").attr("stroke-width",1)}}function m2(n,t){let e=t.length,i=0,r=0,s=0,o=0,a=0;for(let[c,h]of t.entries())i+=n[c],r+=h,s+=n[c]*h,o+=n[c]*n[c],a+=h*h;let l=(e*s-i*r)/(e*o-i*i);return{slope:l,intercept:(r-l*i)/e,r2:Math.pow((e*s-i*r)/Math.sqrt((e*o-i*i)*(e*a-r*r)),2)}}var x2={left:48,top:32,right:16,bottom:64},g2={width:640,height:360,ylabel:"Frequency",zeros:!1,convert:!0,decimals:2,gap:1,heuristic:"d3",tooltipOffset:{dx:16,dy:-64}},Ko=class{constructor(t,e,i){this.data=t;this.context=e;this.clickHandler=_2;this.tooltipText=b2;this.options={...g2,...i}}draw(t){let e=this.options.unit!==void 0&&this.options.unit!==""?ye(this.options.unit):void 0,i=qo(this.context,this.data,this.options.zeros,e),r=ui(x2,ci(this.options.margin)),s=this.options.width-r.left-r.right,o=this.options.height-r.top-r.bottom;for(;t.firstChild;)t.firstChild.remove();let a=sn(t).append("svg").attr("width",s+r.left+r.right).attr("height",o+r.top+r.bottom).attr("class","pacioli chart histogram");if(i===null)hi(a,"No data",this.options);else{let l=a.append("g").attr("transform",`translate(${r.left.toString()},${r.top.toString()})`),c=typeof this.options.lower=="number",h=typeof this.options.upper=="number",u=typeof this.options.bins=="number",f=c?this.options.lower:Math.floor(i.min),p=h?this.options.upper:Math.floor(i.max)+1,m=u?this.options.bins:y2(i.entries,f,p,this.options.heuristic);if(m<=0)throw new Error(`number of bins ${m.toString()} must be a positive number`);if(p<f)throw new Error(`upper limit ${p.toString()} must at least as large as the lower limit ${p.toString()}`);this.params={lower:f,upper:p,nrBins:m},v2(l,s,o,i,f,p,m,i.unit,this.options,this.clickHandler,this.tooltipText)}fi(a,this.options)}nrBins(){return this.params?.nrBins}lower(){return this.params?.lower}upper(){return this.params?.upper}};function _2(n){let{frequency:t,lower:e,upper:i}=n.detail,r="There are "+t.toFixed(0)+" values in the range "+e.toFixed(n.detail.options.decimals)+" to "+i.toFixed(n.detail.options.decimals);alert(r)}function b2(n){let{frequency:t,lower:e,upper:i,options:r}=n.detail;return`${e.toFixed(r.decimals)}..${i.toFixed(r.decimals)}: ${t.toFixed(0)}`}function v2(n,t,e,i,r,s,o,a,l,c,h){let f=(s-r)/o,p=Array.from({length:o}).map((M,E)=>(E+1)*f+r),b=Fo().domain([r,s]).thresholds(p)(i.entries.map(M=>M.value)),v=Un().domain([r,s]).range([0,t]),g=$i(b,function(M){return M.length}),y=l.ylower??0,P=l.yupper??g,S=Un().domain([y,P]).range([e,0]),D=n.append("g").attr("transform",`translate(0,${e.toString()})`).attr("class","x axis"),w=gr(v);l.xticks!==void 0&&w.ticks(l.xticks),D.append("g").call(w);let F=l.xlabel??i.label;D.append("text").attr("x",t).attr("y",32).style("text-anchor","end").text(F+" ["+a.toText()+"]");let d=n.append("g").attr("transform","translate(0,0)").attr("class","y axis"),x=_r(S);l.yticks!==void 0&&x.ticks(l.yticks),d.append("g").call(x),d.append("text").attr("x",-16).attr("y",-16).style("text-anchor","left").text(l.ylabel??"");let _=new On("pacioli tooltip histogram");n.selectAll(".bar").data(b).enter().append("g").attr("class","bar").attr("transform",function(M){return`translate(${v(M.x0).toString()}, ${S(M.length).toString()})`}).append("rect").attr("x",l.gap).attr("width",M=>$i([0,v(M.x1)-v(M.x0)-2*l.gap+1])).attr("height",function(M){return e-S(M.length)}).on("click",(M,E)=>{if(c){_.hide();let R=uv(E,i,l.decimals??2),L=new CustomEvent("onclick",{detail:{values:R.value,frequency:R.frequency,lower:R.lower,upper:R.upper,options:l}});setTimeout(()=>{c(L)},0)}}).on("mouseover",(M,E)=>{if(h){let R=uv(E,i,l.decimals??2),L=new CustomEvent("tooltip",{detail:{values:R.value,frequency:R.frequency,lower:R.lower,upper:R.upper,options:l}});_.show(h(L),M.pageX+l.tooltipOffset.dx,M.pageY+l.tooltipOffset.dy)}}).on("mouseout",()=>{_.hide()})}function y2(n,t,e,i){let r=n.map(s=>s.value);switch(i){case"d3":return Fo().domain([t,e])(r).length;case"sturges":return lv(r);case"freedman-diaconis":return cv(r,t,e);case"seaborn":return Math.max(lv(r),cv(r,t,e));default:throw new Error(`bin size heuristic '${i}' unknown. Expected one of 'd3', 'sturges', 'freedman-diaconis', or 'seaborn'`)}}function lv(n){return Math.ceil(Math.log2(n.length))}function cv(n,t,e){let i=_l(n,.25),r=_l(n,.75);if(i!==void 0&&r!==void 0){let s=2*(r-i)/n.length**.3333333333333333;return s===0?1:Math.ceil((e-t)/s)}else throw new Error("cannot compute Freedman-Diaconis. Is the data valid?")}function uv(n,t,e){let i=n.x0??0,r=n.x1??0,s=n.length,o=[];for(let a of t.entries){let l=a.value;i<=l&&l<r&&o.push({keys:[a.label],value:l.toFixed(e)})}return{value:o,frequency:jt.fromNumber(s),lower:jt.fromNumber(i,t.unit),upper:jt.fromNumber(r,t.unit)}}var gv=jl(xv()),U2={left:40,top:20,right:20,bottom:50},O2={angles:2,width:640,height:360,tooltipOffset:{dx:16,dy:-64}};function F2(n){let{value:t,size:e}=n.detail;alert(`${t}: ${e.toString()}`)}function B2(n){let{value:t,size:e}=n.detail;return`${t}: ${e.toString()}`}var Jo=class{constructor(t,e){this.data=t;this.clickHandler=F2;this.tooltipText=B2;this.options={...O2,...e}}draw(t){let e=this.options;for(;t.firstChild;)t.firstChild.remove();let r=V2(this.data).map(function(u){return{text:u[0],size:u[1]}}),s=ui(U2,ci(this.options.margin)),o=this.options.width-s.left-s.right,a=this.options.height-s.top-s.bottom,l=o+s.left+s.right,c=a+s.top+s.bottom,h=sn(t).append("svg").attr("width",l).attr("height",c).attr("class","pacioli wordcloud");if(r.length===0)hi(h,"No words to display",e);else{let u=h.append("g").attr("transform",`translate(${s.left.toString()},${s.top.toString()})`);k2(u,r,l,c,e,this.clickHandler,this.tooltipText)}fi(h,this.options)}};function k2(n,t,e,i,r,s,o){let a=(0,gv.default)().size([e,i]).words(t).padding(5).rotate(function(){return Math.trunc(Math.random()*r.angles)*(180/r.angles)}).font("Impact").fontSize(c=>c.size).on("end",l);a.start();function l(c){let h=new On("pacioli tooltip wordcloud");n.append("g").attr("transform",`translate(${(a.size()[0]/2).toString()},${(a.size()[1]/2).toString()})`).selectAll("text").data(c).enter().append("text").style("font-size",function(u){return u.size.toString()+"px"}).style("font-family","Impact").attr("text-anchor","middle").attr("transform",function(u){return`translate(${u.x.toString()},${u.y.toString()})rotate(${u.rotate.toString()})`}).text(function(u){return u.text}).on("click",(u,f)=>{if(s){h.hide();let p=new CustomEvent("onclick",{detail:{value:f.text,size:f.size,options:r}});setTimeout(()=>{s(p)},0)}}).on("mouseover",(u,f)=>{if(o){let p=new CustomEvent("tooltip",{detail:{value:f.text,size:f.size,options:r}});h.show(o(p),u.pageX+r.tooltipOffset.dx,u.pageY+r.tooltipOffset.dy)}}).on("mouseout",()=>{h.hide()})}}function V2(n){switch(n.kind){case"list":return n.map(t=>z2(t));default:throw new Error("data wordcloud data kind '"+n.kind+"' unknown")}}function z2(n){switch(n.kind){case"tuple":{let t=n.get(0),e=n.get(1);return[t.value,e.getNum(0,0)]}default:throw new Error("data wordcloud data kind '"+n.kind+"' unknown")}}var cn=jl(ec());function di(n,t){var e;return Math.abs(n)>Math.abs(t)?(e=t/n,e=Math.abs(n)*Math.sqrt(1+e*e)):t!==0?(e=n/t,e=Math.abs(t)*Math.sqrt(1+e*e)):e=0,e}function bn(n,t){let e=[];for(var i=0;i<n;i++)e.push(new Array(t).fill(0));return e}function Qo(n){return new Array(n).fill(0)}function ta(n){return n.map(t=>Array.from(t))}var cf=class{constructor(t){if(t.length===0)throw new Error("Matrix cannot have empty rows.");var e=ta(t);if(this.m=e.length,this.n=e[0].length,this.m<this.n)throw new Error("SVD Error: number of rows must be at least number of columns (m >= n)");var i=Math.min(this.m,this.n);this.s=Qo(Math.min(this.m+1,this.n)),this.U=bn(this.m,i),this.V=bn(this.n,this.n);for(var r=(function(U){for(var z=[];U-- >0;)z.push(0);return z})(this.n),s=(function(U){for(var z=[];U-- >0;)z.push(0);return z})(this.m),o=!0,a=!0,l=Math.min(this.m-1,this.n),c=Math.max(0,Math.min(this.n-2,this.m)),h=0;h<Math.max(l,c);h++){if(h<l){this.s[h]=0;for(var u=h;u<this.m;u++)this.s[h]=di(this.s[h],e[u][h]);if(this.s[h]!==0){e[h][h]<0&&(this.s[h]=-this.s[h]);for(var u=h;u<this.m;u++)e[u][h]/=this.s[h];e[h][h]+=1}this.s[h]=-this.s[h]}for(var f=h+1;f<this.n;f++){if((function(U,z){return U&&z})(h<l,this.s[h]!==0)){for(var p=0,u=h;u<this.m;u++)p+=e[u][h]*e[u][f];p=-p/e[h][h];for(var u=h;u<this.m;u++)e[u][f]+=p*e[u][h]}r[f]=e[h][f]}if((function(U,z){return U&&z})(o,h<l))for(var u=h;u<this.m;u++)this.U[u][h]=e[u][h];if(h<c){r[h]=0;for(var u=h+1;u<this.n;u++)r[h]=di(r[h],r[u]);if(r[h]!==0){r[h+1]<0&&(r[h]=-r[h]);for(var u=h+1;u<this.n;u++)r[u]/=r[h];r[h+1]+=1}if(r[h]=-r[h],(function(U,z){return U&&z})(h+1<this.m,r[h]!==0)){for(var u=h+1;u<this.m;u++)s[u]=0;for(var f=h+1;f<this.n;f++)for(var u=h+1;u<this.m;u++)s[u]+=r[f]*e[u][f];for(var f=h+1;f<this.n;f++)for(var p=-r[f]/r[h+1],u=h+1;u<this.m;u++)e[u][f]+=p*s[u]}if(a)for(var u=h+1;u<this.n;u++)this.V[u][h]=r[u]}}var m=Math.min(this.n,this.m+1);if(l<this.n&&(this.s[l]=e[l][l]),this.m<m&&(this.s[m-1]=0),c+1<m&&(r[c]=e[c][m-1]),r[m-1]=0,o){for(var f=l;f<i;f++){for(var u=0;u<this.m;u++)this.U[u][f]=0;this.U[f][f]=1}for(var h=l-1;h>=0;h--)if(this.s[h]!==0){for(var f=h+1;f<i;f++){for(var p=0,u=h;u<this.m;u++)p+=this.U[u][h]*this.U[u][f];p=-p/this.U[h][h];for(var u=h;u<this.m;u++)this.U[u][f]+=p*this.U[u][h]}for(var u=h;u<this.m;u++)this.U[u][h]=-this.U[u][h];this.U[h][h]=1+this.U[h][h];for(var u=0;u<h-1;u++)this.U[u][h]=0}else{for(var u=0;u<this.m;u++)this.U[u][h]=0;this.U[h][h]=1}}if(a)for(var h=this.n-1;h>=0;h--){if((function(z,X){return z&&X})(h<c,r[h]!==0))for(var f=h+1;f<i;f++){for(var p=0,u=h+1;u<this.n;u++)p+=this.V[u][h]*this.V[u][f];p=-p/this.V[h+1][h];for(var u=h+1;u<this.n;u++)this.V[u][f]+=p*this.V[u][h]}for(var u=0;u<this.n;u++)this.V[u][h]=0;this.V[h][h]=1}for(var b=m-1,v=0,g=Math.pow(2,-52),y=Math.pow(2,-966);m>0;){var h=0,P=0;for(h=m-2;h>=-1&&h!==-1;h--)if(Math.abs(r[h])<=y+g*(Math.abs(this.s[h])+Math.abs(this.s[h+1]))){r[h]=0;break}if(h===m-2)P=4;else{var S=0;for(S=m-1;S>=h&&S!==h;S--){var p=(S!==m?Math.abs(r[S]):0)+(S!==h+1?Math.abs(r[S-1]):0);if(Math.abs(this.s[S])<=y+g*p){this.s[S]=0;break}}S===h?P=3:S===m-1?P=1:(P=2,h=S)}switch(h++,P){case 1:{var D=r[m-2];r[m-2]=0;for(var f=m-2;f>=h;f--){var p=di(this.s[f],D),w=this.s[f]/p,F=D/p;if(this.s[f]=p,f!==h&&(D=-F*r[f-1],r[f-1]=w*r[f-1]),a)for(var u=0;u<this.n;u++)p=w*this.V[u][f]+F*this.V[u][m-1],this.V[u][m-1]=-F*this.V[u][f]+w*this.V[u][m-1],this.V[u][f]=p}}break;case 2:{var D=r[h-1];r[h-1]=0;for(var f=h;f<m;f++){var p=di(this.s[f],D),w=this.s[f]/p,F=D/p;if(this.s[f]=p,D=-F*r[f],r[f]=w*r[f],o)for(var u=0;u<this.m;u++)p=w*this.U[u][f]+F*this.U[u][h-1],this.U[u][h-1]=-F*this.U[u][f]+w*this.U[u][h-1],this.U[u][f]=p}}break;case 3:{var d=Math.max(Math.max(Math.max(Math.max(Math.abs(this.s[m-1]),Math.abs(this.s[m-2])),Math.abs(r[m-2])),Math.abs(this.s[h])),Math.abs(r[h])),x=this.s[m-1]/d,_=this.s[m-2]/d,M=r[m-2]/d,E=this.s[h]/d,R=r[h]/d,L=((_+x)*(_-x)+M*M)/2,I=x*M*(x*M),N=0;(function(X,$){return X||$})(L!==0,I!==0)&&(N=Math.sqrt(L*L+I),L<0&&(N=-N),N=I/(L+N));for(var D=(E+x)*(E-x)+N,O=E*R,f=h;f<m-1;f++){var p=di(D,O),w=D/p,F=O/p;if(f!==h&&(r[f-1]=p),D=w*this.s[f]+F*r[f],r[f]=w*r[f]-F*this.s[f],O=F*this.s[f+1],this.s[f+1]=w*this.s[f+1],a)for(var u=0;u<this.n;u++)p=w*this.V[u][f]+F*this.V[u][f+1],this.V[u][f+1]=-F*this.V[u][f]+w*this.V[u][f+1],this.V[u][f]=p;if(p=di(D,O),w=D/p,F=O/p,this.s[f]=p,D=w*r[f]+F*this.s[f+1],this.s[f+1]=-F*r[f]+w*this.s[f+1],O=F*r[f+1],r[f+1]=w*r[f+1],o&&f<this.m-1)for(var u=0;u<this.m;u++)p=w*this.U[u][f]+F*this.U[u][f+1],this.U[u][f+1]=-F*this.U[u][f]+w*this.U[u][f+1],this.U[u][f]=p}r[m-2]=D,v=v+1}break;case 4:{if(this.s[h]<=0&&(this.s[h]=this.s[h]<0?-this.s[h]:0,a))for(var u=0;u<=b;u++)this.V[u][h]=-this.V[u][h];for(;h<b&&!(this.s[h]>=this.s[h+1]);){var p=this.s[h];if(this.s[h]=this.s[h+1],this.s[h+1]=p,a&&h<this.n-1)for(var u=0;u<this.n;u++)p=this.V[u][h+1],this.V[u][h+1]=this.V[u][h],this.V[u][h]=p;if(o&&h<this.m-1)for(var u=0;u<this.m;u++)p=this.U[u][h+1],this.U[u][h+1]=this.U[u][h],this.U[u][h]=p;h++}v=0,m--}break}}}getU(){return this.U}getV(){return this.V}getSingularValues(){return this.s}getS(){for(var t=bn(this.n,this.n),e=0;e<this.n;e++)t[e][e]=this.s[e];return t}norm2(){return this.s[0]}cond(){return this.s[0]/this.s[Math.min(this.m,this.n)-1]}rank(){for(var t=Math.pow(2,-52),e=Math.max(this.m,this.n)*this.s[0]*t,i=0,r=0;r<this.s.length;r++)this.s[r]>e&&i++;return i}};var uf=class{constructor(t){if(this.n=t.length,t.length===0)throw new Error("Matrix cannot have empty rows.");this.L=bn(this.n,this.n),this.isspd=t[0].length===this.n;for(var e=0;e<this.n;e++){for(var i=this.L[e],r=0,s=0;s<e;s++){for(var o=this.L[s],a=0,l=0;l<s;l++)a+=o[l]*i[l];i[s]=a=(t[e][s]-a)/this.L[s][s],r=r+a*a,this.isspd=(function(c,h){return c&&h})(this.isspd,t[s][e]===t[e][s])}r=t[e][e]-r,this.isspd=(function(c,h){return c&&h})(this.isspd,r>0),this.L[e][e]=Math.sqrt(Math.max(r,0));for(var s=e+1;s<this.n;s++)this.L[e][s]=0}}isSPD(){return this.isspd}getL(){return this.L}solve(t){if(t.length===0)throw new Error("Matrix cannot have empty rows.");if(t[0].length!==this.n)throw new Error("Matrix row dimensions must agree.");if(!this.isspd)throw new Error("Matrix is not symmetric positive definite.");for(var e=ta(t),i=t[0].length,r=0;r<this.n;r++)for(var s=0;s<i;s++){for(var o=0;o<r;o++)e[r][s]-=e[o][s]*this.L[r][o];e[r][s]/=this.L[r][r]}for(var r=this.n-1;r>=0;r--)for(var s=0;s<i;s++){for(var o=r+1;o<this.n;o++)e[r][s]-=e[o][s]*this.L[o][r];e[r][s]/=this.L[r][r]}return e}};var hf=class{constructor(t){if(t.length===0)throw new Error("Matrix cannot have empty rows.");this.m=t.length,this.n=t[0].length,this.QR=t.map(a=>Array.from(a)),this.Rdiag=[];for(var e=0;e<this.n;e++)this.Rdiag.push(0);for(var i=0;i<this.n;i++){for(var r=0,e=i;e<this.m;e++)r=di(r,this.QR[e][i]);if(r!==0){this.QR[i][i]<0&&(r=-r);for(var e=i;e<this.m;e++)this.QR[e][i]/=r;this.QR[i][i]+=1;for(var s=i+1;s<this.n;s++){for(var o=0,e=i;e<this.m;e++)o+=this.QR[e][i]*this.QR[e][s];o=-o/this.QR[i][i];for(var e=i;e<this.m;e++)this.QR[e][s]+=o*this.QR[e][i]}}this.Rdiag[i]=-r}}isFullRank(){for(var t=0;t<this.n;t++)if(this.Rdiag[t]===0)return!1;return!0}getH(){let t=bn(this.m,this.n);for(var e=0;e<this.m;e++)for(var i=0;i<this.n;i++)e>=i?t[e][i]=this.QR[e][i]:t[e][i]=0;return t}getR(){let t=bn(this.n,this.n);for(var e=0;e<this.n;e++)for(var i=0;i<this.n;i++)e<i?t[e][i]=this.QR[e][i]:e===i?t[e][i]=this.Rdiag[e]:t[e][i]=0;return t}getQ(){let t=bn(this.m,this.n);for(var e=this.n-1;e>=0;e--){for(var i=0;i<this.m;i++)t[i][e]=0;t[e][e]=1;for(var r=e;r<this.n;r++)if(this.QR[e][e]!==0){for(var s=0,i=e;i<this.m;i++)s+=this.QR[i][e]*t[i][r];s=-s/this.QR[e][e];for(var i=e;i<this.m;i++)t[i][r]+=s*this.QR[i][e]}}return t}};var ff=class{constructor(t){if(t.length===0)throw new Error("Matrix cannot have empty rows.");this.m=t.length,this.n=t[0].length,this.LU=t.map(f=>Array.from(f)),this.piv=[];for(var e=0;e<this.m;e++)this.piv.push(e);this.pivsign=1;for(var i,r=(function(f){for(var p=[];f-- >0;)p.push(0);return p})(this.m),s=0;s<this.n;s++){for(var e=0;e<this.m;e++)r[e]=this.LU[e][s];for(var e=0;e<this.m;e++){i=this.LU[e];for(var o=Math.min(e,s),a=0,l=0;l<o;l++)a+=i[l]*r[l];i[s]=r[e]-=a}for(var c=s,e=s+1;e<this.m;e++)Math.abs(r[e])>Math.abs(r[c])&&(c=e);if(c!==s){for(var h=0;h<this.n;h++){var u=this.LU[c][h];this.LU[c][h]=this.LU[s][h],this.LU[s][h]=u}var l=this.piv[c];this.piv[c]=this.piv[s],this.piv[s]=l,this.pivsign=-this.pivsign}if((function(f,p){return f&&p})(s<this.m,this.LU[s][s]!==0))for(var e=s+1;e<this.m;e++)this.LU[e][s]/=this.LU[s][s]}}isNonsingular(){for(var t=0;t<this.n;t++)if(this.LU[t][t]===0)return!1;return!0}getL(){for(var t=ta(this.LU),e=0;e<this.m;e++)for(var i=0;i<this.n;i++)e>i?t[e][i]=this.LU[e][i]:e===i?t[e][i]=1:t[e][i]=0;return t}getU(){for(var t=bn(this.n,this.n),e=0;e<this.n;e++)for(var i=0;i<this.n;i++)e<=i?t[e][i]=this.LU[e][i]:t[e][i]=0;return t}getPivot(){return this.piv}det(){if(this.m!==this.n)throw new Error("Matrix must be square.");for(var t=this.pivsign,e=0;e<this.n;e++)t*=this.LU[e][e];return t}};var Vl=class{constructor(t){this.H=[];this.ort=[];this.cdivr=0;this.cdivi=0;this.n=t.length,this.V=bn(this.n,this.n),this.d=Qo(this.n),this.e=Qo(this.n),this.issymmetric=!0;for(var e=0;e<this.n&&this.issymmetric;e++)for(var i=0;i<this.n&&this.issymmetric;i++)this.issymmetric=t[i][e]===t[e][i];if(this.issymmetric){for(var i=0;i<this.n;i++)for(var e=0;e<this.n;e++)this.V[i][e]=t[i][e];this.tred2(),this.tql2()}else{this.H=bn(this.n,this.n),this.ort=Qo(this.n);for(var e=0;e<this.n;e++)for(var i=0;i<this.n;i++)this.H[i][e]=t[i][e];this.orthes(),this.hqr2()}}tred2(){for(var t=0;t<this.n;t++)this.d[t]=this.V[this.n-1][t];for(var e=this.n-1;e>0;e--){for(var i=0,r=0,s=0;s<e;s++)i=i+Math.abs(this.d[s]);if(i===0){this.e[e]=this.d[e-1];for(var t=0;t<e;t++)this.d[t]=this.V[e-1][t],this.V[e][t]=0,this.V[t][e]=0}else{for(var s=0;s<e;s++)this.d[s]/=i,r+=this.d[s]*this.d[s];var o=this.d[e-1],a=Math.sqrt(r);o>0&&(a=-a),this.e[e]=i*a,r=r-o*a,this.d[e-1]=o-a;for(var t=0;t<e;t++)this.e[t]=0;for(var t=0;t<e;t++){o=this.d[t],this.V[t][e]=o,a=this.e[t]+this.V[t][t]*o;for(var s=t+1;s<=e-1;s++)a+=this.V[s][t]*this.d[s],this.e[s]+=this.V[s][t]*o;this.e[t]=a}o=0;for(var t=0;t<e;t++)this.e[t]/=r,o+=this.e[t]*this.d[t];for(var l=o/(r+r),t=0;t<e;t++)this.e[t]-=l*this.d[t];for(var t=0;t<e;t++){o=this.d[t],a=this.e[t];for(var s=t;s<=e-1;s++)this.V[s][t]-=o*this.e[s]+a*this.d[s];this.d[t]=this.V[e-1][t],this.V[e][t]=0}}this.d[e]=r}for(var e=0;e<this.n-1;e++){this.V[this.n-1][e]=this.V[e][e],this.V[e][e]=1;var r=this.d[e+1];if(r!==0){for(var s=0;s<=e;s++)this.d[s]=this.V[s][e+1]/r;for(var t=0;t<=e;t++){for(var a=0,s=0;s<=e;s++)a+=this.V[s][e+1]*this.V[s][t];for(var s=0;s<=e;s++)this.V[s][t]-=a*this.d[s]}}for(var s=0;s<=e;s++)this.V[s][e+1]=0}for(var t=0;t<this.n;t++)this.d[t]=this.V[this.n-1][t],this.V[this.n-1][t]=0;this.V[this.n-1][this.n-1]=1,this.e[0]=0}tql2(){for(var t=1;t<this.n;t++)this.e[t-1]=this.e[t];this.e[this.n-1]=0;for(var e=0,i=0,r=Math.pow(2,-52),s=0;s<this.n;s++){i=Math.max(i,Math.abs(this.d[s])+Math.abs(this.e[s]));for(var o=s;o<this.n&&!(Math.abs(this.e[o])<=r*i);)o++;if(o>s){var a=0;do{a=a+1;var l=this.d[s],c=(this.d[s+1]-l)/(2*this.e[s]),h=di(c,1);c<0&&(h=-h),this.d[s]=this.e[s]/(c+h),this.d[s+1]=this.e[s]*(c+h);for(var u=this.d[s+1],f=l-this.d[s],t=s+2;t<this.n;t++)this.d[t]-=f;e=e+f,c=this.d[o];for(var p=1,m=p,b=p,v=this.e[s+1],g=0,y=0,t=o-1;t>=s;t--){b=m,m=p,y=g,l=p*this.e[t],f=p*c,h=di(c,this.e[t]),this.e[t+1]=g*h,g=this.e[t]/h,p=c/h,c=p*this.d[t]-g*l,this.d[t+1]=f+g*(p*l+g*this.d[t]);for(var P=0;P<this.n;P++)f=this.V[P][t+1],this.V[P][t+1]=g*this.V[P][t]+p*f,this.V[P][t]=p*this.V[P][t]-g*f}c=-g*y*b*v*this.e[s]/u,this.e[s]=g*c,this.d[s]=p*c}while(Math.abs(this.e[s])>r*i)}this.d[s]=this.d[s]+e,this.e[s]=0}for(var t=0;t<this.n-1;t++){for(var P=t,c=this.d[t],S=t+1;S<this.n;S++)this.d[S]<c&&(P=S,c=this.d[S]);if(P!==t){this.d[P]=this.d[t],this.d[t]=c;for(var S=0;S<this.n;S++)c=this.V[S][t],this.V[S][t]=this.V[S][P],this.V[S][P]=c}}}orthes(){for(var t=0,e=this.n-1,i=t+1;i<=e-1;i++){for(var r=0,s=i;s<=e;s++)r=r+Math.abs(this.H[s][i-1]);if(r!==0){for(var o=0,s=e;s>=i;s--)this.ort[s]=this.H[s][i-1]/r,o+=this.ort[s]*this.ort[s];var a=Math.sqrt(o);this.ort[i]>0&&(a=-a),o=o-this.ort[i]*a,this.ort[i]=this.ort[i]-a;for(var l=i;l<this.n;l++){for(var c=0,s=e;s>=i;s--)c+=this.ort[s]*this.H[s][l];c=c/o;for(var s=i;s<=e;s++)this.H[s][l]-=c*this.ort[s]}for(var s=0;s<=e;s++){for(var c=0,l=e;l>=i;l--)c+=this.ort[l]*this.H[s][l];c=c/o;for(var l=i;l<=e;l++)this.H[s][l]-=c*this.ort[l]}this.ort[i]=r*this.ort[i],this.H[i][i-1]=r*a}}for(var s=0;s<this.n;s++)for(var l=0;l<this.n;l++)this.V[s][l]=s===l?1:0;for(var i=e-1;i>=t+1;i--)if(this.H[i][i-1]!==0){for(var s=i+1;s<=e;s++)this.ort[s]=this.H[s][i-1];for(var l=i;l<=e;l++){for(var a=0,s=i;s<=e;s++)a+=this.ort[s]*this.V[s][l];a=a/this.ort[i]/this.H[i][i-1];for(var s=i;s<=e;s++)this.V[s][l]+=a*this.ort[s]}}}cdiv(t,e,i,r){var s,o;Math.abs(i)>Math.abs(r)?(s=r/i,o=i+s*r,this.cdivr=(t+s*e)/o,this.cdivi=(e-s*t)/o):(s=i/r,o=r+s*i,this.cdivr=(s*t+e)/o,this.cdivi=(s*e-t)/o)}hqr2(){for(var t=this.n,e=t-1,i=0,r=t-1,s=Math.pow(2,-52),o=0,a=0,l=0,c=0,h=0,u=0,f,p,m,b,v=0,g=0;g<t;g++){(function(E,R){return E||R})(g<i,g>r)&&(this.d[g]=this.H[g][g],this.e[g]=0);for(var y=Math.max(g-1,0);y<t;y++)v=v+Math.abs(this.H[g][y])}for(var P=0;e>=i;){for(var S=e;S>i&&(h=Math.abs(this.H[S-1][S-1])+Math.abs(this.H[S][S]),h===0&&(h=v),!(Math.abs(this.H[S][S-1])<s*h));)S--;if(S===e)this.H[e][e]=this.H[e][e]+o,this.d[e]=this.H[e][e],this.e[e]=0,e--,P=0;else if(S===e-1){if(p=this.H[e][e-1]*this.H[e-1][e],a=(this.H[e-1][e-1]-this.H[e][e])/2,l=a*a+p,u=Math.sqrt(Math.abs(l)),this.H[e][e]=this.H[e][e]+o,this.H[e-1][e-1]=this.H[e-1][e-1]+o,m=this.H[e][e],l>=0){a>=0?u=a+u:u=a-u,this.d[e-1]=m+u,this.d[e]=this.d[e-1],u!==0&&(this.d[e]=m-p/u),this.e[e-1]=0,this.e[e]=0,m=this.H[e][e-1],h=Math.abs(m)+Math.abs(u),a=m/h,l=u/h,c=Math.sqrt(a*a+l*l),a=a/c,l=l/c;for(var y=e-1;y<t;y++)u=this.H[e-1][y],this.H[e-1][y]=l*u+a*this.H[e][y],this.H[e][y]=l*this.H[e][y]-a*u;for(var g=0;g<=e;g++)u=this.H[g][e-1],this.H[g][e-1]=l*u+a*this.H[g][e],this.H[g][e]=l*this.H[g][e]-a*u;for(var g=i;g<=r;g++)u=this.V[g][e-1],this.V[g][e-1]=l*u+a*this.V[g][e],this.V[g][e]=l*this.V[g][e]-a*u}else this.d[e-1]=m+a,this.d[e]=m+a,this.e[e-1]=u,this.e[e]=-u;e=e-2,P=0}else{if(m=this.H[e][e],b=0,p=0,S<e&&(b=this.H[e-1][e-1],p=this.H[e][e-1]*this.H[e-1][e]),P===10){o+=m;for(var g=i;g<=e;g++)this.H[g][g]-=m;h=Math.abs(this.H[e][e-1])+Math.abs(this.H[e-1][e-2]),m=b=.75*h,p=-.4375*h*h}if(P===30&&(h=(b-m)/2,h=h*h+p,h>0)){h=Math.sqrt(h),b<m&&(h=-h),h=m-p/((b-m)/2+h);for(var g=i;g<=e;g++)this.H[g][g]-=h;o+=h,m=b=p=.964}P=P+1;for(var D=e-2;D>=S&&(u=this.H[D][D],c=m-u,h=b-u,a=(c*h-p)/this.H[D+1][D]+this.H[D][D+1],l=this.H[D+1][D+1]-u-c-h,c=this.H[D+2][D+1],h=Math.abs(a)+Math.abs(l)+Math.abs(c),a=a/h,l=l/h,c=c/h,!(D===S||Math.abs(this.H[D][D-1])*(Math.abs(l)+Math.abs(c))<s*(Math.abs(a)*(Math.abs(this.H[D-1][D-1])+Math.abs(u)+Math.abs(this.H[D+1][D+1])))));)D--;for(var g=D+2;g<=e;g++)this.H[g][g-2]=0,g>D+2&&(this.H[g][g-3]=0);for(var w=D;w<=e-1;w++){var F=w!==e-1;if(w!==D){if(a=this.H[w][w-1],l=this.H[w+1][w-1],c=F?this.H[w+2][w-1]:0,m=Math.abs(a)+Math.abs(l)+Math.abs(c),m===0)continue;a=a/m,l=l/m,c=c/m}if(h=Math.sqrt(a*a+l*l+c*c),a<0&&(h=-h),h!==0){w!==D?this.H[w][w-1]=-h*m:S!==D&&(this.H[w][w-1]=-this.H[w][w-1]),a=a+h,m=a/h,b=l/h,u=c/h,l=l/a,c=c/a;for(var y=w;y<t;y++)a=this.H[w][y]+l*this.H[w+1][y],F&&(a=a+c*this.H[w+2][y],this.H[w+2][y]=this.H[w+2][y]-a*u),this.H[w][y]=this.H[w][y]-a*m,this.H[w+1][y]=this.H[w+1][y]-a*b;for(var g=0;g<=Math.min(e,w+3);g++)a=m*this.H[g][w]+b*this.H[g][w+1],F&&(a=a+u*this.H[g][w+2],this.H[g][w+2]=this.H[g][w+2]-a*c),this.H[g][w]=this.H[g][w]-a,this.H[g][w+1]=this.H[g][w+1]-a*l;for(var g=i;g<=r;g++)a=m*this.V[g][w]+b*this.V[g][w+1],F&&(a=a+u*this.V[g][w+2],this.V[g][w+2]=this.V[g][w+2]-a*c),this.V[g][w]=this.V[g][w]-a,this.V[g][w+1]=this.V[g][w+1]-a*l}}}}if(v!==0){for(e=t-1;e>=0;e--)if(a=this.d[e],l=this.e[e],l===0){var S=e;this.H[e][e]=1;for(var g=e-1;g>=0;g--){p=this.H[g][g]-a,c=0;for(var y=S;y<=e;y++)c=c+this.H[g][y]*this.H[y][e];if(this.e[g]<0)u=p,h=c;else if(S=g,this.e[g]===0?p!==0?this.H[g][e]=-c/p:this.H[g][e]=-c/(s*v):(m=this.H[g][g+1],b=this.H[g+1][g],l=(this.d[g]-a)*(this.d[g]-a)+this.e[g]*this.e[g],f=(m*h-u*c)/l,this.H[g][e]=f,Math.abs(m)>Math.abs(u)?this.H[g+1][e]=(-c-p*f)/m:this.H[g+1][e]=(-h-b*f)/u),f=Math.abs(this.H[g][e]),s*f*f>1)for(var y=g;y<=e;y++)this.H[y][e]=this.H[y][e]/f}}else if(l<0){var S=e-1;Math.abs(this.H[e][e-1])>Math.abs(this.H[e-1][e])?(this.H[e-1][e-1]=l/this.H[e][e-1],this.H[e-1][e]=-(this.H[e][e]-a)/this.H[e][e-1]):(this.cdiv(0,-this.H[e-1][e],this.H[e-1][e-1]-a,l),this.H[e-1][e-1]=this.cdivr,this.H[e-1][e]=this.cdivi),this.H[e][e-1]=0,this.H[e][e]=1;for(var g=e-2;g>=0;g--){var d=0,x=0,_=0,M=0;d=0,x=0;for(var y=S;y<=e;y++)d=d+this.H[g][y]*this.H[y][e-1],x=x+this.H[g][y]*this.H[y][e];if(p=this.H[g][g]-a,this.e[g]<0)u=p,c=d,h=x;else if(S=g,this.e[g]===0?(this.cdiv(-d,-x,p,l),this.H[g][e-1]=this.cdivr,this.H[g][e]=this.cdivi):(m=this.H[g][g+1],b=this.H[g+1][g],_=(this.d[g]-a)*(this.d[g]-a)+this.e[g]*this.e[g]-l*l,M=(this.d[g]-a)*2*l,(function(L,I){return L&&I})(_===0,M===0)&&(_=s*v*(Math.abs(p)+Math.abs(l)+Math.abs(m)+Math.abs(b)+Math.abs(u))),this.cdiv(m*c-u*d+l*x,m*h-u*x-l*d,_,M),this.H[g][e-1]=this.cdivr,this.H[g][e]=this.cdivi,Math.abs(m)>Math.abs(u)+Math.abs(l)?(this.H[g+1][e-1]=(-d-p*this.H[g][e-1]+l*this.H[g][e])/m,this.H[g+1][e]=(-x-p*this.H[g][e]-l*this.H[g][e-1])/m):(this.cdiv(-c-b*this.H[g][e-1],-h-b*this.H[g][e],u,l),this.H[g+1][e-1]=this.cdivr,this.H[g+1][e]=this.cdivi)),f=Math.max(Math.abs(this.H[g][e-1]),Math.abs(this.H[g][e])),s*f*f>1)for(var y=g;y<=e;y++)this.H[y][e-1]=this.H[y][e-1]/f,this.H[y][e]=this.H[y][e]/f}}for(var g=0;g<t;g++)if((function(R,L){return R||L})(g<i,g>r))for(var y=g;y<t;y++)this.V[g][y]=this.H[g][y];for(var y=t-1;y>=i;y--)for(var g=i;g<=r;g++){u=0;for(var w=i;w<=Math.min(y,r);w++)u=u+this.V[g][w]*this.H[w][y];this.V[g][y]=u}}}getV(){return this.V}getRealEigenvalues(){return this.d}getImagEigenvalues(){return this.e}getD(){for(var t=bn(this.n,this.n),e=0;e<this.n;e++){for(var i=0;i<this.n;i++)t[e][i]=0;t[e][e]=this.d[e],this.e[e]>0?t[e][e+1]=this.e[e]:this.e[e]<0&&(t[e][e-1]=this.e[e])}return t}};var Jp=!1,H2=he.scalar(ae.ONE),_v=ae.ONE,S9={yotta:{symbol:"Y",factor:Math.pow(10,24)},zetta:{symbol:"Z",factor:Math.pow(10,21)},exa:{symbol:"E",factor:Math.pow(10,18)},peta:{symbol:"P",factor:Math.pow(10,15)},tera:{symbol:"T",factor:Math.pow(10,12)},giga:{symbol:"G",factor:Math.pow(10,9)},mega:{symbol:"M",factor:Math.pow(10,6)},kilo:{symbol:"k",factor:Math.pow(10,3)},hecto:{symbol:"h",factor:Math.pow(10,2)},deca:{symbol:"da",factor:Math.pow(10,1)},deci:{symbol:"d",factor:Math.pow(10,-1)},centi:{symbol:"c",factor:Math.pow(10,-2)},milli:{symbol:"m",factor:Math.pow(10,-3)},micro:{symbol:"\xB5",factor:Math.pow(10,-6)},nano:{symbol:"n",factor:Math.pow(10,-9)},pico:{symbol:"p",factor:Math.pow(10,-12)},femto:{symbol:"f",factor:Math.pow(10,-15)},atto:{symbol:"a",factor:Math.pow(10,-18)},zepto:{symbol:"z",factor:Math.pow(10,-21)},yocto:{symbol:"y",factor:Math.pow(10,-24)}};function bv(n){let t=Ne(n)[2];for(let e of t)if(e!==0)return!1;return!0}function vv(n){return va(he.scalar(n.shape.multiplier))}function yv(n){let t=Ne(n);return ne(t,n.nrRows,n.nrColumns,"COO",n.shape.dimensionless())}function Qp(n,t){let e=t.position,i=new he(n.shape.multiplier,nn.empty(),Fe.ONE,n.shape.columnDimension,n.shape.columnUnit),r=be(i),s=Ne(n),o=s[0],a=s[1],l=s[2];for(let[c,h]of o.entries())h===e&&xe(r,0,a[c],l[c]);return r}function wv(n){return va(n.shape.row())}function Mv(n){let t=n.nrRows,e=Array.from({length:t});for(let i=0;i<t;i++)e[i]=n.shape.rowCoordinates(i);return Re(e)}function Sv(n,t){return n.position<t.position}function Ev(n,t){return Ws(Qp(Ws(n),t))}function Tv(n){let t=n.nrColumns,e=Array.from({length:t});for(let i=0;i<t;i++)e[i]=n.shape.columnCoordinates(i);return Re(e)}function Av(n){return va(n.shape.column())}function Cv(n,t,e){return M0(n,t.position,e.position)}function Rv(n,t,e){return S0(n,t.position,e.position)}function Pv(n){let t=n.items[0].items,e=new nn(t[0].indexSets),i=new nn(t[1].indexSets),r=new he(t[2].shape.multiplier,e,Fe.ONE,i,Fe.ONE),s=be(r);for(let o of n.items){let a=o.items;xe(s,a[0].position,a[1].position,It(a[2],0,0))}return s}function Iv(n){return fn(n,function(t){return Math.sign(t)},n.shape.dimensionless())}function Dv(n){return fn(n,function(t){return 1},n.shape.dimensionless())}function Lv(n){return fn(n,function(t){return 0<t?1:0},n.shape.dimensionless())}function Nv(n){return fn(n,function(t){return t<0?1:0},n.shape.dimensionless())}function Uv(n,t){let e=It(n,0,0);if(e===0)return be(t.shape);let i=be(t.shape),r=[],s=0,o=Ne(t),a=o[0],l=o[1],c=o[2];for(let[h,u]of a.entries()){let f=l[h],p=c[h];if(s<e)r[s]=[u,f,p],s+=1;else{let m=0;for(let b=1;b<s;b++)r[b][2]<r[m][2]&&(m=b);p>r[m][2]&&(r[m]=[u,f,p])}}for(let h=0;h<s;h++)xe(i,r[h][0],r[h][1],r[h][2]);return i}function Ov(n,t){let e=It(n,0,0);if(e===0)return be(t.shape);let i=be(t.shape),r=[],s=0,o=Ne(t),a=o[0],l=o[1],c=o[2];for(let[h,u]of a.entries()){let f=l[h],p=c[h];if(s<e)r[s]=[u,f,p],s+=1;else{let m=0;for(let b=1;b<s;b++)r[b][2]>r[m][2]&&(m=b);p<r[m][2]&&(r[m]=[u,f,p])}}for(let h=0;h<s;h++)xe(i,r[h][0],r[h][1],r[h][2]);return i}function tm(n){let t=be(n.shape.leftIdentity());for(let e=0;e<n.nrRows;e++)xe(t,e,e,1);return t}function Fv(n){let t=be(n.shape.rightIdentity());for(let e=0;e<n.nrColumns;e++)xe(t,e,e,1);return t}function zl(n){return fn(n,function(t){return t===0?0:1/t},n.shape.reciprocal())}function Ws(n){let t=be(n.shape.transpose()),e=Ne(n),i=e[0],r=e[1],s=e[2];for(let[o,a]of i.entries())xe(t,r[o],a,s[o]);return t}function em(n){return Ws(zl(n))}function Bv(n,t){return ea(n,em(t))}function ea(n,t){return ne(cn.default.dot(oe(n),oe(t)),n.nrRows,t.nrColumns,"full",n.shape.dot(t.shape))}function kv(n,t){return Jp&&n.storage==="CCS"?ne(cn.default.ccsmul(ss(n),ss(t)),n.nrRows,t.nrColumns,"CCS",n.shape):Ui(n,t,function(e,i){return e*i},n.shape.mult(t.shape))}function Vv(n,t){return Ui(n,t,function(e,i){return i===0?0:e/i},n.shape.mult(t.shape.reciprocal()))}function zv(n,t){return Ui(n,t,function(e,i){if(e<0&&(e=-e),i<0&&(i=-i),i>e){let r=e;e=i,i=r}if(e===0)return i;if(i===0)return e;for(;;){if(e%=i,e===0)return i;if(i%=e,i===0)return e}},n.shape)}function nm(n,t){return Jp&&n.storage==="CCS"?ne(cn.default.ccsadd(ss(n),ss(t)),n.nrRows,t.nrColumns,"CCS",n.shape):Ui(n,t,function(e,i){return e+i},n.shape)}function Hv(n,t){return Jp&&n.storage==="CCS"?ne(cn.default.ccssub(ss(n),ss(t)),n.nrRows,t.nrColumns,"CCS",n.shape):Ui(n,t,function(e,i){return e-i},n.shape)}function im(n){return fn(n,function(t){return-t},n.shape)}function df(n,t){let e=It(n,0,0);return fn(t,function(i){return e*i},t.shape.scale(n.shape))}function Gv(n,t){let e=It(t,0,0);return fn(n,function(i){return e*i},n.shape.scale(t.shape))}function rm(n,t){return df(zl(t),n)}function Wv(n){let t=Ne(n)[2],e=0;for(let r of t)e+=r;let i=be(he.scalar(n.shape.multiplier));return xe(i,0,0,e),i}function Xv(n,t){return Ui(n,t,function(e,i){if(i===0)return e;{let r=e%i;return r<0?r+Math.abs(i):r}},n.shape)}function qv(n,t){return Ui(n,t,function(e,i){return i===0?e:e-i*Math.round(e/i)},n.shape)}function Yv(n,t){return Ui(n,t,function(e,i){return i===0?e:e%i},n.shape)}function $v(n,t){return Ui(n,t,function(e,i){return i===0?0:Math.trunc(e/i)},n.shape.mult(t.shape.reciprocal()))}function Zv(n,t){return ne(cn.default.max(oe(n),oe(t)),n.nrRows,n.nrColumns,"full",n.shape)}function jv(n,t){return ne(cn.default.min(oe(n),oe(t)),n.nrRows,n.nrColumns,"full",n.shape)}function Kv(n){return ne(cn.default.sin(oe(n)),n.nrRows,n.nrColumns,"full",n.shape.dimensionless())}function Jv(n){return ne(cn.default.cos(oe(n)),n.nrRows,n.nrColumns,"full",n.shape.dimensionless())}function Qv(n){return ne(cn.default.tan(oe(n)),n.nrRows,n.nrColumns,"full",n.shape.dimensionless())}function ty(n){return fn(n,function(t){return Math.floor(t)},n.shape.dimensionless())}function ey(n){return fn(n,function(t){return Math.ceil(t)},n.shape.dimensionless())}function ny(n){return fn(n,function(t){return Math.trunc(t)},n.shape.dimensionless())}function iy(n){return fn(n,function(t){return Math.round(t)},n.shape.dimensionless())}function ry(n){return fn(n,function(t){return Math.abs(t)},n.shape)}function sm(n,t){let e=It(t,0,0);if(e===0)return tm(n);if(e===1)return n;if(e<0)return sm(ne(cn.default.inv(oe(n)),n.nrColumns,n.nrRows,"full",n.shape),im(t));{let i=n;for(let r=1;r<e;r++)i=ea(i,n);return i}}function sy(n,t){let e=It(t,0,0);return ne(cn.default.pow(oe(n),e),n.nrRows,n.nrColumns,"full",n.shape)}function oy(n,t){let e=cn.default.log(oe(t)),i=ke(e[0][0]);return rm(ne(cn.default.log(oe(n)),n.nrRows,n.nrColumns,"full",n.shape),i)}function ay(n){return ne(cn.default.exp(oe(n)),n.nrRows,n.nrColumns,"full",n.shape)}function ly(n){return ne(cn.default.log(oe(n)),n.nrRows,n.nrColumns,"full",n.shape)}function cy(n,t){return!rr(n,t,function(e,i){return e>=i},!0)}function uy(n,t){return!rr(n,t,function(e,i){return e>i},!1)}function hy(n,t){return!rr(n,t,function(e,i){return e<=i},!0)}function fy(n,t){return!rr(n,t,function(e,i){return e<i},!1)}function dy(n){return fn(n,function(t){return Math.sqrt(t)},n.shape.expt(1/2))}function py(n){return fn(n,function(t){return Math.cbrt(t)},n.shape.expt(1/3))}function my(n){let t=new hf(oe(n)),e=t.getQ(),i=t.getR(),r=n.nrRows,s=n.nrColumns,o=be(n.shape.leftIdentity()),a=be(n.shape);for(let l=0;l<r;l++)for(let c=0;c<s;c++)xe(o,l,c,e[l][c]);for(let l=0;l<s;l++)for(let c=0;c<s;c++)xe(a,l,c,i[l][c]);return Hn([o,a])}function xy(n){let t=new ff(oe(n)),e=t.getL(),i=t.getU(),r=t.getPivot(),s=n.nrRows,o=n.nrColumns,a=be(n.shape.leftIdentity()),l=be(n.shape.leftIdentity()),c=be(n.shape);for(let h=0;h<s;h++)for(let u=0;u<o;u++)xe(l,h,u,e[h][u]);for(let h=0;h<o;h++)for(let u=0;u<o;u++)xe(c,h,u,i[h][u]);for(let h=0;h<s;h++)for(let u=0;u<s;u++)xe(a,h,r[h],1);return Hn([a,l,c])}function gy(n){let t=new Vl(oe(n)),e=t.getD(),i=t.getV(),r=n.nrRows,s=be(n.shape),o=be(n.shape);for(let a=0;a<r;a++)for(let l=0;l<r;l++)xe(s,a,l,e[a][l]),xe(o,a,l,i[a][l]);return Hn([s,o])}function _y(n){let t=new Vl(oe(n)),e=t.getRealEigenvalues(),i=t.getImagEigenvalues(),r=t.getV(),s=n.nrRows,o=[];for(let a=0;a<s;a++){let l=Er([[0,0,e[a]]],he.scalar(n.shape.multiplier)),c=Er([[0,0,i[a]]],he.scalar(n.shape.multiplier)),h=be(n.shape.row());for(let u=0;u<s;u++)xe(h,u,0,r[u][a]);o.push(Hn([l,c,h]))}return Re(o)}function by(n,t){let e=1*Math.pow(2,-52),i=om(n).items,r=Math.max(e,e*It(i[0].items[0],0,0)*Math.max(n.nrRows,n.nrColumns)),s=be(n.shape.dim_inv());for(let a of i){let l=a,[c,h,u]=l.items,f=zl(c);if(Math.abs(It(c,0,0))>r){let p=df(f,ea(u,Ws(h)));s=nm(s,p)}}let o=ea(s,t);if(o.nrColumns!==t.nrColumns)throw new Error("Incorrect matrix shape issue in solve");if(o.nrRows!==n.nrColumns)throw new Error("Incorrect matrix shape issue in solve");return o}var G2=!0;function om(n){let t=n.nrRows<n.nrColumns,e=t?n.nrColumns:n.nrRows,i=t?n.nrRows:n.nrColumns,r=t?n.shape.column().reciprocal():n.shape.row(),s=t?n.shape.row():n.shape.column().reciprocal(),o=oe(t?Ws(n):n);if(G2){let a=new cf(o),l=a.getSingularValues(),c=a.getU(),h=a.getV(),u=l.length,f=[];for(let p=0;p<u;p++){let m=Er([[0,0,l[p]]],he.scalar(n.shape.multiplier)),b=be(r);for(let g=0;g<e;g++)xe(b,g,0,c[g][p]);let v=be(s);for(let g=0;g<i;g++)xe(v,g,0,h[g][p]);f.push(Hn(t?[m,v,b]:[m,b,v]))}return Re(f)}else{let a=cn.default.svd(o),l=a.S.length,c=[];for(let h=0;h<l;h++){let u=Er([[0,0,a.S[h]]],he.scalar(n.shape.multiplier)),f=be(r);for(let m=0;m<e;m++)xe(f,m,0,a.U[m][h]);let p=be(s);for(let m=0;m<i;m++)xe(p,m,0,a.V[m][h]);c.push(Hn(t?[u,p,f]:[u,f,p]))}return Re(c)}}function vy(n){let t=n.nrRows,e=n.nrColumns;if(t!==e)throw new Error("Matrix must be square for Cholesky decomposition");let i=oe(n),r=new uf(i);if(!r.isSPD())throw new Error("matrix not positive definite in Cholesky decomposition");let s=r.getL();return ne(s,t,e,"full",new he(n.shape.multiplier.expt(1/2),n.shape.rowDimension,n.shape.rowUnit,n.shape.columnDimension,Fe.ONE))}function yy(){return ne([[Math.random()]],1,1,"full",H2)}function wy(n){let t=be(n.shape.dimensionless()),e=Ne(n),i=e[0],r=e[1],s=e[2],o=[];for(let[a,l]of i.entries())o[a]=[l,r[a],s[a]];o.sort(function(a,l){return a[2]>l[2]?1:a[2]<l[2]?-1:0});for(let[a,l]of o.entries())xe(t,l[0],l[1],a+1);return t}function My(n){return cc(Array.from({length:It(n,0,0)}))}function Sy(n,t){return n.items[It(t,0,0)]}function Ey(n,t,e){return n.items[It(t,0,0)]=e,un}function Ty(n){return ke(n.items.length)}function Ay(n){return Xm(n),un}function Cy(n,t){let e=Array.from({length:Math.min(n.items.length,t.items.length)});for(let i=0;i<e.length;i++)e[i]=Hn([n.items[i],t.items[i]]);return Re(e)}function Ry(n,t){return Re(t.items.map(e=>n(e)))}function am(n,t){return Re([...n.items,...t.items])}function Py(n){return Re(n.items.reverse())}function Iy(n){let t=Array.from({length:n.items.length-1});for(let e=0;e<t.length;e++)t[e]=n.items[e+1];return Re(t)}function W2(n){return Re([n])}function Dy(n,t){return t.items[It(n,0,0)]}function Ly(n){let t=It(n,0,0),e=Array.from({length:t});for(let i=0;i<t;i++)e[i]=ke(i);return Re(e)}function Ny(n,t,e){let i=n;for(let r of e.items)i=t.apply(t,[i,r]);return i}function Uy(n){return ke(n.items.length)}function Oy(n){return n.items[0]}function Fy(n,t){let e=t.items;if(e.length===0)throw new Error("Cannot fold an empty list");let i=e[0];for(let r=1;r<e.length;r++)i=n.apply(n,[i,e[r]]);return i}function By(n,t){return Re(n.items.sort(function(e,i){return It(t.apply(t,[e,i]),0,0)}))}function ky(n,t){return am(W2(n),t)}function Vy(n,t){return n.items.some(e=>yi(e,t))}function zy(){return Re([])}function Hy(){return new lc}function Gy(n,t){return t.lookup(n)}function Wy(n,t,e){return e.store(n,t)}function Xy(n){return n.keys()}function qy(){return Qs([])}function Yy(n){return ke(n.items.length)}function $y(n,t,e){let i=n;for(let r of e.items)i=t.apply(t,[i,r]);return i}function Zy(n){let t=n.shape;if(t===void 0)throw new Error("No unit info available in unit2string. It must be called with a unit literal (e.g. unit2string(|metre|)");let e=t.rowOrder(),i=t.columnOrder();if(e===0&&i===0)return t.unitAt(0,0).toText();throw new Se("unit2string is only implemented for scalars, not for vectors and matrices")}function jy(n,t){return ke(n.localeCompare(t))}function Ky(n,t){return n+t}function Jy(n,t){return Re(n.split(t))}function Qy(n,t){let e=n.length;if(e===0)throw new Error("char_at called on empty string");let i=It(t,0,0)%e;return n.charAt(i<0?i+e:i)}function t1(n){return ke(n.length)}function e1(n,t,e,i){return n+t.padStart(Math.max(0,It(e,0,0)-n.length),i)}function n1(n){return n.trim()}function i1(n){return ke(Number(n))}function r1(n,...t){if(typeof n!="string")throw new Error(`Illegal format string. The first argument to format must be a string. Found: 

${T0(n)}`);let e=n,i="",r=0,s=e.length,o=0;for(;o<s;){let a=e[o];if(a==="%"){if(o+1===s)throw new Error(`unfinished format directive at end of format string ${e}`);switch(e[o+1]){case"%":{i+="%",o+=2;break}case"s":{i+=wn(t[r++]),o+=2;break}case"n":{i+=`
`,o+=2;break}default:{let h=/^%([0-9]*)d/.exec(e.slice(o));if(h!==null&&h[0].length>0){let u;try{u=h[1]===""?null:Number.parseInt(h[1])}catch{u=null}let f=t[r++];if(typeof f!="object"||f.kind!=="matrix")throw new Error("Expected matrix for %d format argument");let p=It(f,0,0).toFixed(0);i+=u===null?p:p.padStart(u," "),o+=h[0].length}else{let f=/^%([0-9]*)?(?:[.]([0-9]*))?([e|f])/.exec(e.slice(o));if(f!==null&&f[0].length>0){let p;try{p=f[2]===void 0?ni:Number.parseInt(f[2])}catch{p=ni}let m;try{m=f[1]===void 0?null:Number.parseInt(f[1])}catch{m=null}let b=f[3],v=t[r++];if(typeof v!="object")throw new Error("Expected matrix for %d format argument");if(v.kind==="matrix")if(v.nrRows===1&&v.nrColumns===1){let g=It(v,0,0).toFixed(p),y=v.shape.unitAt(0,0).toText(),P=y==="1"?g:g+" "+y;i+=m===null?P:P.padStart(m," ")}else i+=wn(v);else if(v.kind==="custom"){let g=v.format(b,p);i+=m===null?g:g.padStart(m," ")}else throw new Error("Expected a matrix or a bignum for %f or %e argument");o+=f[0].length}else i+=a,o++}}}}else i+=a,o++}return i}var Ki=class n{constructor(t){this.value=t;this.kind="custom";this.subkind="bignum"}compare(t){if(t instanceof n)return this.value.comparedTo(t.value)??Number.NaN;throw new Error("invalid comparison")}format(t,e){switch(t){case"e":return this.value.toExponential(e);case"f":return this.value.toFormat(e);case"d":return this.value.toFormat(0)}}stringify(){return this.value.toString()}};var X2=/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i,lm=Math.ceil,mi=Math.floor,Fn="[BigNumber Error] ",s1=Fn+"Number primitive has more than 15 significant digits: ",Li=1e14,Qt=14,cm=9007199254740991,um=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13],Qr=1e7,Qe=1e9;function o1(n){var t,e,i,r=y.prototype={constructor:y,toString:null,valueOf:null},s=new y(1),o=20,a=4,l=-7,c=21,h=-1e7,u=1e7,f=!1,p=1,m=0,b={prefix:"",groupSize:3,secondaryGroupSize:0,groupSeparator:",",decimalSeparator:".",fractionGroupSize:0,fractionGroupSeparator:"\xA0",suffix:""},v="0123456789abcdefghijklmnopqrstuvwxyz",g=!0;function y(d,x){var _,M,E,R,L,I,N,O,U=this;if(!(U instanceof y))return new y(d,x);if(x==null){if(d&&d._isBigNumber===!0){U.s=d.s,!d.c||d.e>u?U.c=U.e=null:d.e<h?U.c=[U.e=0]:(U.e=d.e,U.c=d.c.slice());return}if((I=typeof d=="number")&&d*0==0){if(U.s=1/d<0?(d=-d,-1):1,d===~~d){for(R=0,L=d;L>=10;L/=10,R++);R>u?U.c=U.e=null:(U.e=R,U.c=[d]);return}O=String(d)}else{if(!X2.test(O=String(d)))return i(U,O,I);U.s=O.charCodeAt(0)==45?(O=O.slice(1),-1):1}(R=O.indexOf("."))>-1&&(O=O.replace(".","")),(L=O.search(/e/i))>0?(R<0&&(R=L),R+=+O.slice(L+1),O=O.substring(0,L)):R<0&&(R=O.length)}else{if(Ie(x,2,v.length,"Base"),x==10&&g)return U=new y(d),w(U,o+U.e+1,a);if(O=String(d),I=typeof d=="number"){if(d*0!=0)return i(U,O,I,x);if(U.s=1/d<0?(O=O.slice(1),-1):1,y.DEBUG&&O.replace(/^0\.0*|\./,"").length>15)throw Error(s1+d)}else U.s=O.charCodeAt(0)===45?(O=O.slice(1),-1):1;for(_=v.slice(0,x),R=L=0,N=O.length;L<N;L++)if(_.indexOf(M=O.charAt(L))<0){if(M=="."){if(L>R){R=N;continue}}else if(!E&&(O==O.toUpperCase()&&(O=O.toLowerCase())||O==O.toLowerCase()&&(O=O.toUpperCase()))){E=!0,L=-1,R=0;continue}return i(U,String(d),I,x)}I=!1,O=e(O,x,10,U.s),(R=O.indexOf("."))>-1?O=O.replace(".",""):R=O.length}for(L=0;O.charCodeAt(L)===48;L++);for(N=O.length;O.charCodeAt(--N)===48;);if(O=O.slice(L,++N)){if(N-=L,I&&y.DEBUG&&N>15&&(d>cm||d!==mi(d)))throw Error(s1+U.s*d);if((R=R-L-1)>u)U.c=U.e=null;else if(R<h)U.c=[U.e=0];else{if(U.e=R,U.c=[],L=(R+1)%Qt,R<0&&(L+=Qt),L<N){for(L&&U.c.push(+O.slice(0,L)),N-=Qt;L<N;)U.c.push(+O.slice(L,L+=Qt));L=Qt-(O=O.slice(L)).length}else L-=N;for(;L--;O+="0");U.c.push(+O)}}else U.c=[U.e=0]}y.clone=o1,y.ROUND_UP=0,y.ROUND_DOWN=1,y.ROUND_CEIL=2,y.ROUND_FLOOR=3,y.ROUND_HALF_UP=4,y.ROUND_HALF_DOWN=5,y.ROUND_HALF_EVEN=6,y.ROUND_HALF_CEIL=7,y.ROUND_HALF_FLOOR=8,y.EUCLID=9,y.config=y.set=function(d){var x,_;if(d!=null)if(typeof d=="object"){if(d.hasOwnProperty(x="DECIMAL_PLACES")&&(_=d[x],Ie(_,0,Qe,x),o=_),d.hasOwnProperty(x="ROUNDING_MODE")&&(_=d[x],Ie(_,0,8,x),a=_),d.hasOwnProperty(x="EXPONENTIAL_AT")&&(_=d[x],_&&_.pop?(Ie(_[0],-Qe,0,x),Ie(_[1],0,Qe,x),l=_[0],c=_[1]):(Ie(_,-Qe,Qe,x),l=-(c=_<0?-_:_))),d.hasOwnProperty(x="RANGE"))if(_=d[x],_&&_.pop)Ie(_[0],-Qe,-1,x),Ie(_[1],1,Qe,x),h=_[0],u=_[1];else if(Ie(_,-Qe,Qe,x),_)h=-(u=_<0?-_:_);else throw Error(Fn+x+" cannot be zero: "+_);if(d.hasOwnProperty(x="CRYPTO"))if(_=d[x],_===!!_)if(_)if(typeof crypto<"u"&&crypto&&(crypto.getRandomValues||crypto.randomBytes))f=_;else throw f=!_,Error(Fn+"crypto unavailable");else f=_;else throw Error(Fn+x+" not true or false: "+_);if(d.hasOwnProperty(x="MODULO_MODE")&&(_=d[x],Ie(_,0,9,x),p=_),d.hasOwnProperty(x="POW_PRECISION")&&(_=d[x],Ie(_,0,Qe,x),m=_),d.hasOwnProperty(x="FORMAT"))if(_=d[x],typeof _=="object")b=_;else throw Error(Fn+x+" not an object: "+_);if(d.hasOwnProperty(x="ALPHABET"))if(_=d[x],typeof _=="string"&&!/^.?$|[+\-.\s]|(.).*\1/.test(_))g=_.slice(0,10)=="0123456789",v=_;else throw Error(Fn+x+" invalid: "+_)}else throw Error(Fn+"Object expected: "+d);return{DECIMAL_PLACES:o,ROUNDING_MODE:a,EXPONENTIAL_AT:[l,c],RANGE:[h,u],CRYPTO:f,MODULO_MODE:p,POW_PRECISION:m,FORMAT:b,ALPHABET:v}},y.isBigNumber=function(d){if(!d||d._isBigNumber!==!0)return!1;if(!y.DEBUG)return!0;var x,_,M=d.c,E=d.e,R=d.s;t:if({}.toString.call(M)=="[object Array]"){if((R===1||R===-1)&&E>=-Qe&&E<=Qe&&E===mi(E)){if(M[0]===0){if(E===0&&M.length===1)return!0;break t}if(x=(E+1)%Qt,x<1&&(x+=Qt),String(M[0]).length==x){for(x=0;x<M.length;x++)if(_=M[x],_<0||_>=Li||_!==mi(_))break t;if(_!==0)return!0}}}else if(M===null&&E===null&&(R===null||R===1||R===-1))return!0;throw Error(Fn+"Invalid BigNumber: "+d)},y.maximum=y.max=function(){return S(arguments,-1)},y.minimum=y.min=function(){return S(arguments,1)},y.random=(function(){var d=9007199254740992,x=Math.random()*d&2097151?function(){return mi(Math.random()*d)}:function(){return(Math.random()*1073741824|0)*8388608+(Math.random()*8388608|0)};return function(_){var M,E,R,L,I,N=0,O=[],U=new y(s);if(_==null?_=o:Ie(_,0,Qe),L=lm(_/Qt),f)if(crypto.getRandomValues){for(M=crypto.getRandomValues(new Uint32Array(L*=2));N<L;)I=M[N]*131072+(M[N+1]>>>11),I>=9e15?(E=crypto.getRandomValues(new Uint32Array(2)),M[N]=E[0],M[N+1]=E[1]):(O.push(I%1e14),N+=2);N=L/2}else if(crypto.randomBytes){for(M=crypto.randomBytes(L*=7);N<L;)I=(M[N]&31)*281474976710656+M[N+1]*1099511627776+M[N+2]*4294967296+M[N+3]*16777216+(M[N+4]<<16)+(M[N+5]<<8)+M[N+6],I>=9e15?crypto.randomBytes(7).copy(M,N):(O.push(I%1e14),N+=7);N=L/7}else throw f=!1,Error(Fn+"crypto unavailable");if(!f)for(;N<L;)I=x(),I<9e15&&(O[N++]=I%1e14);for(L=O[--N],_%=Qt,L&&_&&(I=um[Qt-_],O[N]=mi(L/I)*I);O[N]===0;O.pop(),N--);if(N<0)O=[R=0];else{for(R=-1;O[0]===0;O.splice(0,1),R-=Qt);for(N=1,I=O[0];I>=10;I/=10,N++);N<Qt&&(R-=Qt-N)}return U.e=R,U.c=O,U}})(),y.sum=function(){for(var d=1,x=arguments,_=new y(x[0]);d<x.length;)_=_.plus(x[d++]);return _},e=(function(){var d="0123456789";function x(_,M,E,R){for(var L,I=[0],N,O=0,U=_.length;O<U;){for(N=I.length;N--;I[N]*=M);for(I[0]+=R.indexOf(_.charAt(O++)),L=0;L<I.length;L++)I[L]>E-1&&(I[L+1]==null&&(I[L+1]=0),I[L+1]+=I[L]/E|0,I[L]%=E)}return I.reverse()}return function(_,M,E,R,L){var I,N,O,U,z,X,$,tt,it=_.indexOf("."),ht=o,rt=a;for(it>=0&&(U=m,m=0,_=_.replace(".",""),tt=new y(M),X=tt.pow(_.length-it),m=U,tt.c=x(wr(pi(X.c),X.e,"0"),10,E,d),tt.e=tt.c.length),$=x(_,M,E,L?(I=v,d):(I=d,v)),O=U=$.length;$[--U]==0;$.pop());if(!$[0])return I.charAt(0);if(it<0?--O:(X.c=$,X.e=O,X.s=R,X=t(X,tt,ht,rt,E),$=X.c,z=X.r,O=X.e),N=O+ht+1,it=$[N],U=E/2,z=z||N<0||$[N+1]!=null,z=rt<4?(it!=null||z)&&(rt==0||rt==(X.s<0?3:2)):it>U||it==U&&(rt==4||z||rt==6&&$[N-1]&1||rt==(X.s<0?8:7)),N<1||!$[0])_=z?wr(I.charAt(1),-ht,I.charAt(0)):I.charAt(0);else{if($.length=N,z)for(--E;++$[--N]>E;)$[N]=0,N||(++O,$=[1].concat($));for(U=$.length;!$[--U];);for(it=0,_="";it<=U;_+=I.charAt($[it++]));_=wr(_,O,I.charAt(0))}return _}})(),t=(function(){function d(M,E,R){var L,I,N,O,U=0,z=M.length,X=E%Qr,$=E/Qr|0;for(M=M.slice();z--;)N=M[z]%Qr,O=M[z]/Qr|0,L=$*N+O*X,I=X*N+L%Qr*Qr+U,U=(I/R|0)+(L/Qr|0)+$*O,M[z]=I%R;return U&&(M=[U].concat(M)),M}function x(M,E,R,L){var I,N;if(R!=L)N=R>L?1:-1;else for(I=N=0;I<R;I++)if(M[I]!=E[I]){N=M[I]>E[I]?1:-1;break}return N}function _(M,E,R,L){for(var I=0;R--;)M[R]-=I,I=M[R]<E[R]?1:0,M[R]=I*L+M[R]-E[R];for(;!M[0]&&M.length>1;M.splice(0,1));}return function(M,E,R,L,I){var N,O,U,z,X,$,tt,it,ht,rt,q,K,ft,lt,mt,pt,Bt,wt=M.s==E.s?1:-1,vt=M.c,G=E.c;if(!vt||!vt[0]||!G||!G[0])return new y(!M.s||!E.s||(vt?G&&vt[0]==G[0]:!G)?NaN:vt&&vt[0]==0||!G?wt*0:wt/0);for(it=new y(wt),ht=it.c=[],O=M.e-E.e,wt=R+O+1,I||(I=Li,O=xi(M.e/Qt)-xi(E.e/Qt),wt=wt/Qt|0),U=0;G[U]==(vt[U]||0);U++);if(G[U]>(vt[U]||0)&&O--,wt<0)ht.push(1),z=!0;else{for(lt=vt.length,pt=G.length,U=0,wt+=2,X=mi(I/(G[0]+1)),X>1&&(G=d(G,X,I),vt=d(vt,X,I),pt=G.length,lt=vt.length),ft=pt,rt=vt.slice(0,pt),q=rt.length;q<pt;rt[q++]=0);Bt=G.slice(),Bt=[0].concat(Bt),mt=G[0],G[1]>=I/2&&mt++;do{if(X=0,N=x(G,rt,pt,q),N<0){if(K=rt[0],pt!=q&&(K=K*I+(rt[1]||0)),X=mi(K/mt),X>1)for(X>=I&&(X=I-1),$=d(G,X,I),tt=$.length,q=rt.length;x($,rt,tt,q)==1;)X--,_($,pt<tt?Bt:G,tt,I),tt=$.length,N=1;else X==0&&(N=X=1),$=G.slice(),tt=$.length;if(tt<q&&($=[0].concat($)),_(rt,$,q,I),q=rt.length,N==-1)for(;x(G,rt,pt,q)<1;)X++,_(rt,pt<q?Bt:G,q,I),q=rt.length}else N===0&&(X++,rt=[0]);ht[U++]=X,rt[0]?rt[q++]=vt[ft]||0:(rt=[vt[ft]],q=1)}while((ft++<lt||rt[0]!=null)&&wt--);z=rt[0]!=null,ht[0]||ht.splice(0,1)}if(I==Li){for(U=1,wt=ht[0];wt>=10;wt/=10,U++);w(it,R+(it.e=U+O*Qt-1)+1,L,z)}else it.e=O,it.r=+z;return it}})();function P(d,x,_,M){var E,R,L,I,N;if(_==null?_=a:Ie(_,0,8),!d.c)return d.toString();if(E=d.c[0],L=d.e,x==null)N=pi(d.c),N=M==1||M==2&&(L<=l||L>=c)?mf(N,L):wr(N,L,"0");else if(d=w(new y(d),x,_),R=d.e,N=pi(d.c),I=N.length,M==1||M==2&&(x<=R||R<=l)){for(;I<x;N+="0",I++);N=mf(N,R)}else if(x-=L+(M===2&&R>L),N=wr(N,R,"0"),R+1>I){if(--x>0)for(N+=".";x--;N+="0");}else if(x+=R-I,x>0)for(R+1==I&&(N+=".");x--;N+="0");return d.s<0&&E?"-"+N:N}function S(d,x){for(var _,M,E=1,R=new y(d[0]);E<d.length;E++)M=new y(d[E]),(!M.s||(_=Xs(R,M))===x||_===0&&R.s===x)&&(R=M);return R}function D(d,x,_){for(var M=1,E=x.length;!x[--E];x.pop());for(E=x[0];E>=10;E/=10,M++);return(_=M+_*Qt-1)>u?d.c=d.e=null:_<h?d.c=[d.e=0]:(d.e=_,d.c=x),d}i=(function(){var d=/^(-?)0([xbo])(?=\w[\w.]*$)/i,x=/^([^.]+)\.$/,_=/^\.([^.]+)$/,M=/^-?(Infinity|NaN)$/,E=/^\s*\+(?=[\w.])|^\s+|\s+$/g;return function(R,L,I,N){var O,U=I?L:L.replace(E,"");if(M.test(U))R.s=isNaN(U)?null:U<0?-1:1;else{if(!I&&(U=U.replace(d,function(z,X,$){return O=($=$.toLowerCase())=="x"?16:$=="b"?2:8,!N||N==O?X:z}),N&&(O=N,U=U.replace(x,"$1").replace(_,"0.$1")),L!=U))return new y(U,O);if(y.DEBUG)throw Error(Fn+"Not a"+(N?" base "+N:"")+" number: "+L);R.s=null}R.c=R.e=null}})();function w(d,x,_,M){var E,R,L,I,N,O,U,z=d.c,X=um;if(z){t:{for(E=1,I=z[0];I>=10;I/=10,E++);if(R=x-E,R<0)R+=Qt,L=x,N=z[O=0],U=mi(N/X[E-L-1]%10);else if(O=lm((R+1)/Qt),O>=z.length)if(M){for(;z.length<=O;z.push(0));N=U=0,E=1,R%=Qt,L=R-Qt+1}else break t;else{for(N=I=z[O],E=1;I>=10;I/=10,E++);R%=Qt,L=R-Qt+E,U=L<0?0:mi(N/X[E-L-1]%10)}if(M=M||x<0||z[O+1]!=null||(L<0?N:N%X[E-L-1]),M=_<4?(U||M)&&(_==0||_==(d.s<0?3:2)):U>5||U==5&&(_==4||M||_==6&&(R>0?L>0?N/X[E-L]:0:z[O-1])%10&1||_==(d.s<0?8:7)),x<1||!z[0])return z.length=0,M?(x-=d.e+1,z[0]=X[(Qt-x%Qt)%Qt],d.e=-x||0):z[0]=d.e=0,d;if(R==0?(z.length=O,I=1,O--):(z.length=O+1,I=X[Qt-R],z[O]=L>0?mi(N/X[E-L]%X[L])*I:0),M)for(;;)if(O==0){for(R=1,L=z[0];L>=10;L/=10,R++);for(L=z[0]+=I,I=1;L>=10;L/=10,I++);R!=I&&(d.e++,z[0]==Li&&(z[0]=1));break}else{if(z[O]+=I,z[O]!=Li)break;z[O--]=0,I=1}for(R=z.length;z[--R]===0;z.pop());}d.e>u?d.c=d.e=null:d.e<h&&(d.c=[d.e=0])}return d}function F(d){var x,_=d.e;return _===null?d.toString():(x=pi(d.c),x=_<=l||_>=c?mf(x,_):wr(x,_,"0"),d.s<0?"-"+x:x)}return r.absoluteValue=r.abs=function(){var d=new y(this);return d.s<0&&(d.s=1),d},r.comparedTo=function(d,x){return Xs(this,new y(d,x))},r.decimalPlaces=r.dp=function(d,x){var _,M,E,R=this;if(d!=null)return Ie(d,0,Qe),x==null?x=a:Ie(x,0,8),w(new y(R),d+R.e+1,x);if(!(_=R.c))return null;if(M=((E=_.length-1)-xi(this.e/Qt))*Qt,E=_[E])for(;E%10==0;E/=10,M--);return M<0&&(M=0),M},r.dividedBy=r.div=function(d,x){return t(this,new y(d,x),o,a)},r.dividedToIntegerBy=r.idiv=function(d,x){return t(this,new y(d,x),0,1)},r.exponentiatedBy=r.pow=function(d,x){var _,M,E,R,L,I,N,O,U,z=this;if(d=new y(d),d.c&&!d.isInteger())throw Error(Fn+"Exponent not an integer: "+F(d));if(x!=null&&(x=new y(x)),I=d.e>14,!z.c||!z.c[0]||z.c[0]==1&&!z.e&&z.c.length==1||!d.c||!d.c[0])return U=new y(Math.pow(+F(z),I?d.s*(2-pf(d)):+F(d))),x?U.mod(x):U;if(N=d.s<0,x){if(x.c?!x.c[0]:!x.s)return new y(NaN);M=!N&&z.isInteger()&&x.isInteger(),M&&(z=z.mod(x))}else{if(d.e>9&&(z.e>0||z.e<-1||(z.e==0?z.c[0]>1||I&&z.c[1]>=24e7:z.c[0]<8e13||I&&z.c[0]<=9999975e7)))return R=z.s<0&&pf(d)?-0:0,z.e>-1&&(R=1/R),new y(N?1/R:R);m&&(R=lm(m/Qt+2))}for(I?(_=new y(.5),N&&(d.s=1),O=pf(d)):(E=Math.abs(+F(d)),O=E%2),U=new y(s);;){if(O){if(U=U.times(z),!U.c)break;R?U.c.length>R&&(U.c.length=R):M&&(U=U.mod(x))}if(E){if(E=mi(E/2),E===0)break;O=E%2}else if(d=d.times(_),w(d,d.e+1,1),d.e>14)O=pf(d);else{if(E=+F(d),E===0)break;O=E%2}z=z.times(z),R?z.c&&z.c.length>R&&(z.c.length=R):M&&(z=z.mod(x))}return M?U:(N&&(U=s.div(U)),x?U.mod(x):R?w(U,m,a,L):U)},r.integerValue=function(d){var x=new y(this);return d==null?d=a:Ie(d,0,8),w(x,x.e+1,d)},r.isEqualTo=r.eq=function(d,x){return Xs(this,new y(d,x))===0},r.isFinite=function(){return!!this.c},r.isGreaterThan=r.gt=function(d,x){return Xs(this,new y(d,x))>0},r.isGreaterThanOrEqualTo=r.gte=function(d,x){return(x=Xs(this,new y(d,x)))===1||x===0},r.isInteger=function(){return!!this.c&&xi(this.e/Qt)>this.c.length-2},r.isLessThan=r.lt=function(d,x){return Xs(this,new y(d,x))<0},r.isLessThanOrEqualTo=r.lte=function(d,x){return(x=Xs(this,new y(d,x)))===-1||x===0},r.isNaN=function(){return!this.s},r.isNegative=function(){return this.s<0},r.isPositive=function(){return this.s>0},r.isZero=function(){return!!this.c&&this.c[0]==0},r.minus=function(d,x){var _,M,E,R,L=this,I=L.s;if(d=new y(d,x),x=d.s,!I||!x)return new y(NaN);if(I!=x)return d.s=-x,L.plus(d);var N=L.e/Qt,O=d.e/Qt,U=L.c,z=d.c;if(!N||!O){if(!U||!z)return U?(d.s=-x,d):new y(z?L:NaN);if(!U[0]||!z[0])return z[0]?(d.s=-x,d):new y(U[0]?L:a==3?-0:0)}if(N=xi(N),O=xi(O),U=U.slice(),I=N-O){for((R=I<0)?(I=-I,E=U):(O=N,E=z),E.reverse(),x=I;x--;E.push(0));E.reverse()}else for(M=(R=(I=U.length)<(x=z.length))?I:x,I=x=0;x<M;x++)if(U[x]!=z[x]){R=U[x]<z[x];break}if(R&&(E=U,U=z,z=E,d.s=-d.s),x=(M=z.length)-(_=U.length),x>0)for(;x--;U[_++]=0);for(x=Li-1;M>I;){if(U[--M]<z[M]){for(_=M;_&&!U[--_];U[_]=x);--U[_],U[M]+=Li}U[M]-=z[M]}for(;U[0]==0;U.splice(0,1),--O);return U[0]?D(d,U,O):(d.s=a==3?-1:1,d.c=[d.e=0],d)},r.modulo=r.mod=function(d,x){var _,M,E=this;return d=new y(d,x),!E.c||!d.s||d.c&&!d.c[0]?new y(NaN):!d.c||E.c&&!E.c[0]?new y(E):(p==9?(M=d.s,d.s=1,_=t(E,d,0,3),d.s=M,_.s*=M):_=t(E,d,0,p),d=E.minus(_.times(d)),!d.c[0]&&p==1&&(d.s=E.s),d)},r.multipliedBy=r.times=function(d,x){var _,M,E,R,L,I,N,O,U,z,X,$,tt,it,ht,rt=this,q=rt.c,K=(d=new y(d,x)).c;if(!q||!K||!q[0]||!K[0])return!rt.s||!d.s||q&&!q[0]&&!K||K&&!K[0]&&!q?d.c=d.e=d.s=null:(d.s*=rt.s,!q||!K?d.c=d.e=null:(d.c=[0],d.e=0)),d;for(M=xi(rt.e/Qt)+xi(d.e/Qt),d.s*=rt.s,N=q.length,z=K.length,N<z&&(tt=q,q=K,K=tt,E=N,N=z,z=E),E=N+z,tt=[];E--;tt.push(0));for(it=Li,ht=Qr,E=z;--E>=0;){for(_=0,X=K[E]%ht,$=K[E]/ht|0,L=N,R=E+L;R>E;)O=q[--L]%ht,U=q[L]/ht|0,I=$*O+U*X,O=X*O+I%ht*ht+tt[R]+_,_=(O/it|0)+(I/ht|0)+$*U,tt[R--]=O%it;tt[R]=_}return _?++M:tt.splice(0,1),D(d,tt,M)},r.negated=function(){var d=new y(this);return d.s=-d.s||null,d},r.plus=function(d,x){var _,M=this,E=M.s;if(d=new y(d,x),x=d.s,!E||!x)return new y(NaN);if(E!=x)return d.s=-x,M.minus(d);var R=M.e/Qt,L=d.e/Qt,I=M.c,N=d.c;if(!R||!L){if(!I||!N)return new y(E/0);if(!I[0]||!N[0])return N[0]?d:new y(I[0]?M:E*0)}if(R=xi(R),L=xi(L),I=I.slice(),E=R-L){for(E>0?(L=R,_=N):(E=-E,_=I),_.reverse();E--;_.push(0));_.reverse()}for(E=I.length,x=N.length,E-x<0&&(_=N,N=I,I=_,x=E),E=0;x;)E=(I[--x]=I[x]+N[x]+E)/Li|0,I[x]=Li===I[x]?0:I[x]%Li;return E&&(I=[E].concat(I),++L),D(d,I,L)},r.precision=r.sd=function(d,x){var _,M,E,R=this;if(d!=null&&d!==!!d)return Ie(d,1,Qe),x==null?x=a:Ie(x,0,8),w(new y(R),d,x);if(!(_=R.c))return null;if(E=_.length-1,M=E*Qt+1,E=_[E]){for(;E%10==0;E/=10,M--);for(E=_[0];E>=10;E/=10,M++);}return d&&R.e+1>M&&(M=R.e+1),M},r.shiftedBy=function(d){return Ie(d,-cm,cm),this.times("1e"+d)},r.squareRoot=r.sqrt=function(){var d,x,_,M,E,R=this,L=R.c,I=R.s,N=R.e,O=o+4,U=new y("0.5");if(I!==1||!L||!L[0])return new y(!I||I<0&&(!L||L[0])?NaN:L?R:1/0);if(I=Math.sqrt(+F(R)),I==0||I==1/0?(x=pi(L),(x.length+N)%2==0&&(x+="0"),I=Math.sqrt(+x),N=xi((N+1)/2)-(N<0||N%2),I==1/0?x="5e"+N:(x=I.toExponential(),x=x.slice(0,x.indexOf("e")+1)+N),_=new y(x)):_=new y(I+""),_.c[0]){for(N=_.e,I=N+O,I<3&&(I=0);;)if(E=_,_=U.times(E.plus(t(R,E,O,1))),pi(E.c).slice(0,I)===(x=pi(_.c)).slice(0,I))if(_.e<N&&--I,x=x.slice(I-3,I+1),x=="9999"||!M&&x=="4999"){if(!M&&(w(E,E.e+o+2,0),E.times(E).eq(R))){_=E;break}O+=4,I+=4,M=1}else{(!+x||!+x.slice(1)&&x.charAt(0)=="5")&&(w(_,_.e+o+2,1),d=!_.times(_).eq(R));break}}return w(_,_.e+o+1,a,d)},r.toExponential=function(d,x){return d!=null&&(Ie(d,0,Qe),d++),P(this,d,x,1)},r.toFixed=function(d,x){return d!=null&&(Ie(d,0,Qe),d=d+this.e+1),P(this,d,x)},r.toFormat=function(d,x,_){var M,E=this;if(_==null)d!=null&&x&&typeof x=="object"?(_=x,x=null):d&&typeof d=="object"?(_=d,d=x=null):_=b;else if(typeof _!="object")throw Error(Fn+"Argument not an object: "+_);if(M=E.toFixed(d,x),E.c){var R,L=M.split("."),I=+_.groupSize,N=+_.secondaryGroupSize,O=_.groupSeparator||"",U=L[0],z=L[1],X=E.s<0,$=X?U.slice(1):U,tt=$.length;if(N&&(R=I,I=N,N=R,tt-=R),I>0&&tt>0){for(R=tt%I||I,U=$.substr(0,R);R<tt;R+=I)U+=O+$.substr(R,I);N>0&&(U+=O+$.slice(R)),X&&(U="-"+U)}M=z?U+(_.decimalSeparator||"")+((N=+_.fractionGroupSize)?z.replace(new RegExp("\\d{"+N+"}\\B","g"),"$&"+(_.fractionGroupSeparator||"")):z):U}return(_.prefix||"")+M+(_.suffix||"")},r.toFraction=function(d){var x,_,M,E,R,L,I,N,O,U,z,X,$=this,tt=$.c;if(d!=null&&(I=new y(d),!I.isInteger()&&(I.c||I.s!==1)||I.lt(s)))throw Error(Fn+"Argument "+(I.isInteger()?"out of range: ":"not an integer: ")+F(I));if(!tt)return new y($);for(x=new y(s),O=_=new y(s),M=N=new y(s),X=pi(tt),R=x.e=X.length-$.e-1,x.c[0]=um[(L=R%Qt)<0?Qt+L:L],d=!d||I.comparedTo(x)>0?R>0?x:O:I,L=u,u=1/0,I=new y(X),N.c[0]=0;U=t(I,x,0,1),E=_.plus(U.times(M)),E.comparedTo(d)!=1;)_=M,M=E,O=N.plus(U.times(E=O)),N=E,x=I.minus(U.times(E=x)),I=E;return E=t(d.minus(_),M,0,1),N=N.plus(E.times(O)),_=_.plus(E.times(M)),N.s=O.s=$.s,R=R*2,z=t(O,M,R,a).minus($).abs().comparedTo(t(N,_,R,a).minus($).abs())<1?[O,M]:[N,_],u=L,z},r.toNumber=function(){return+F(this)},r.toPrecision=function(d,x){return d!=null&&Ie(d,1,Qe),P(this,d,x,2)},r.toString=function(d){var x,_=this,M=_.s,E=_.e;return E===null?M?(x="Infinity",M<0&&(x="-"+x)):x="NaN":(d==null?x=E<=l||E>=c?mf(pi(_.c),E):wr(pi(_.c),E,"0"):d===10&&g?(_=w(new y(_),o+E+1,a),x=wr(pi(_.c),_.e,"0")):(Ie(d,2,v.length,"Base"),x=e(wr(pi(_.c),E,"0"),10,d,M,!0)),M<0&&_.c[0]&&(x="-"+x)),x},r.valueOf=r.toJSON=function(){return F(this)},r._isBigNumber=!0,r[Symbol.toStringTag]="BigNumber",r[Symbol.for("nodejs.util.inspect.custom")]=r.valueOf,n!=null&&y.set(n),y}function xi(n){var t=n|0;return n>0||n===t?t:t-1}function pi(n){for(var t,e,i=1,r=n.length,s=n[0]+"";i<r;){for(t=n[i++]+"",e=Qt-t.length;e--;t="0"+t);s+=t}for(r=s.length;s.charCodeAt(--r)===48;);return s.slice(0,r+1||1)}function Xs(n,t){var e,i,r=n.c,s=t.c,o=n.s,a=t.s,l=n.e,c=t.e;if(!o||!a)return null;if(e=r&&!r[0],i=s&&!s[0],e||i)return e?i?0:-a:o;if(o!=a)return o;if(e=o<0,i=l==c,!r||!s)return i?0:!r^e?1:-1;if(!i)return l>c^e?1:-1;for(a=(l=r.length)<(c=s.length)?l:c,o=0;o<a;o++)if(r[o]!=s[o])return r[o]>s[o]^e?1:-1;return l==c?0:l>c^e?1:-1}function Ie(n,t,e,i){if(n<t||n>e||n!==mi(n))throw Error(Fn+(i||"Argument")+(typeof n=="number"?n<t||n>e?" out of range: ":" not an integer: ":" not a primitive number: ")+String(n))}function pf(n){var t=n.c.length-1;return xi(n.e/Qt)==t&&n.c[t]%2!=0}function mf(n,t){return(n.length>1?n.charAt(0)+"."+n.slice(1):n)+(t<0?"e":"e+")+t}function wr(n,t,e){var i,r;if(t<0){for(r=e+".";++t;r+=e);n=r+n}else if(i=n.length,++t>i){for(r=e,t-=i;--t;r+=e);n+=r}else t<i&&(n=n.slice(0,t)+"."+n.slice(t));return n}var xf=o1();var hm=q2(14);function q2(n){return xf.config({DECIMAL_PLACES:n}),n}function a1(n){return new Ki(new xf(n))}function l1(n,t){return new Ki(n.value.plus(t.value))}function c1(n,t){return new Ki(n.value.minus(t.value))}function u1(n,t){return new Ki(n.value.multipliedBy(t.value))}function h1(n,t){return new Ki(n.value.dividedBy(t.value))}function f1(n){return new Ki(n.value.sqrt())}function d1(n,t){return new Ki(n.value.exponentiatedBy(It(t,0,0)))}function p1(n,t){return ke(n.value.comparedTo(t.value))}function m1(){return ke(hm)}function x1(n){return hm=It(n,0,0),xf.config({DECIMAL_PLACES:hm}),un}function Mr(n,t="definition"){let e=null,i=null,r=n.getAttribute(t);if(r!==null){let o=r.split(":");if(o.length===2)e=o[0],i=o[1];else if(o.length===3&&o[0]==="lib")e="$"+o[1]+"_"+o[1],i=o[2];else throw new Error(`definition ${r} is invalid. Expected a string of the form 'script:definition'.`)}if(e===null||i===null)throw new Error(`definition not found.

 Please give a 'definition' attribute of the form 'script:definition' with a valid value or function name.`);let s=xc(e,i);if(s instanceof Pr){let o=gf(n).map(a=>fm(a)).map(a=>a.pacioliValue);return s.call(...o)}else return s}function gf(n){return[...n.children].filter(t=>t.nodeName==="PARAMETER")}function _f(n,t){let e=gf(n);if(e.length!==t.length){let i=n.getAttribute("definition");throw new Error(`invalid number of arugments for definition '${i??"unknown"}'. Expected ${e.length.toString()}, but got ${t.length.toString()}.`)}for(let[i,r]of e.entries())r.innerText=t[i]}function g1(n){let t=new MutationObserver(()=>{try{n.parametersChanged()}catch(e){n.displayError(e instanceof Error?e.message:String(e))}});return t.observe(n,{attributes:!1,childList:!0,subtree:!0}),t}function fm(n){let t=n.getAttribute("label")??"n/a",e=n.getAttribute("type")??"number",i=n.getAttribute("unit")??"1",r=n.innerText;try{switch(e){case"string":return{type:"string",label:t,value:r,pacioliValue:_c(r)};case"number":{if(r==="")throw new Error(`invalid value for ${e} parameter ${t}`);let s=gc(r+" * "+i);return{type:"number",label:t,value:r,unit:i,pacioliUnit:s.unit,pacioliValue:ls(Number(s.magnitude),s.unit)}}case"boole":return{type:"boole",label:t,value:r,pacioliValue:r==="true"?A0:C0};default:throw new Error(`unexpected parameter type '${e}' for parameter '${t}'. Expected 'string', 'number', or 'boole'.`)}}catch(s){throw new Error(`cannot read value ${r} for ${e} parameter ${t}:

 ${s instanceof Error?s.message:String(s)}.`)}}function na(n){let t=n.getAttribute("for");if(t===null)throw new Se("No 'for' attribute found. Provide a 'for' attribute with the target's element id as value.");{let e=[];for(let i of t.split(",")){let r=i.trim(),s=document.getElementById(r);if(s===null)throw new Se(`Could not find element '${r}'. Provide a valid element id in the 'for' attribute.`);e.push(s)}return e}}function Y2(n,t){let e={};for(let i of t){let r=n.getAttribute(i);r!==null&&(e={...e,[i]:r})}return e}function $2(n,t){let e={};for(let i of t){let r=n.getAttribute(i);if(r!==null){let s=Number(r);if(Number.isFinite(s))e={...e,[i]:s};else throw new Error(`Invalid number ${r} for attritube ${i}`)}}return e}function Z2(n,t){let e={};for(let i of t)e={...e,[i]:n.hasAttribute(i)};return e}var j2=!1;function ze(n,t){if(j2){let e=["id","definition"];for(let i of n.getAttributeNames())!e.includes(i)&&!t.strings.includes(i)&&!t.booleans.includes(i)&&!t.numbers.includes(i)&&console.warn(`Skipping unknown attribute ${i}`)}return{...Y2(n,t.strings),...Z2(n,t.booleans),...$2(n,t.numbers)}}function tn(n,t){if(!n.hasAttribute("options"))return{};let e=Mr(n,"options");if(e.kind==="list"){let i=new Map;for(let s of e){if(s.kind!=="tuple")throw new Error(`found a ${s.kind} in the options instead of a tuple. Chart options must be pairs (tuple) of strings.`);let o=s.items;if(o[0].kind!=="string")throw new Error(`chart option key must be a string, got a ${o[0].kind}`);if(o[1].kind!=="string")throw new Error(`chart option value for ${o[0].value} must be a string, got a ${o[1].kind}`);i.has(o[0].value)&&console.warn(`Duplicate chart attribute ${o[0].value}`);let a=o[0].value,l=o[1].value;i.set(a,l)}let r={};for(let s of t.strings)i.has(s)&&(r={...r,[s]:i.get(s)},i.set(s,null));for(let s of t.booleans)i.has(s)&&(r={...r,[s]:i.get(s)==="true"},i.set(s,null));for(let s of t.numbers)if(i.has(s)){let o=i.get(s),a=Number(o);if(Number.isFinite(a))r={...r,[s]:a},i.set(s,null);else throw new Error(`invalid number ${a.toString()} for attritube ${s}`)}for(let s of i.keys())i.get(s)!==null&&console.warn(`Ignoring unknown chart option '${s}'`);return r}else throw new Error(`attribute options must be a list, got a ${e.kind}`)}function _1(n,t){n.addEventListener("change",e=>{e.preventDefault();let i=e.target;t(i.value)})}function ts(n,t){n.addEventListener("click",e=>{t(),e.preventDefault()})}function Hl(n,t){n.addEventListener("change",e=>{e.preventDefault(),t(e.target.checked)})}function bf(n,t,e=0){let i=n.getAttribute(t);return Number(i??e)}function b1(n,t,e){e===void 0?n.removeAttribute(t):n.setAttribute(t,e.toString())}function Gl(n,t,e){return n.getAttribute(t)??e}function v1(n,t,e){e===void 0?n.removeAttribute(t):n.setAttribute(t,e)}function ia(n,t){return n.hasAttribute(t)}function y1(n,t,e){e===!0?n.setAttribute(t,""):n.removeAttribute(t)}function He(...n){return n.reduce((t,e)=>({strings:[...t.strings,...e.strings],booleans:[...t.booleans,...e.booleans],numbers:[...t.numbers,...e.numbers]}),{strings:[],booleans:[],numbers:[]})}function Ge(n){return[...n.strings,...n.booleans,...n.numbers]}var w1=document.createElement("template");w1.innerHTML=`
  <style>
    .error-root {
      background: yellow;
      color: red;
      padding: 8pt;
    }
  </style>
  <div class="error-root">
    <pre class="error-content"></pre>
    <button class="close-button">Close</button>
  </div>
  <div class="content">
  </div>
`;var We={strings:["definition","caption"],booleans:[],numbers:["width","height"]},ra=class extends HTMLElement{constructor(){super(...arguments);this.isInitialized=!1}set definition(e){this.setStringAttribute("definition",e)}get definition(){return this.getStringAttribute("definition")}get caption(){return this.getStringAttribute("caption")}set caption(e){this.setStringAttribute("caption",e)}set width(e){this.setNumberAttribute("width",e)}get width(){return this.getNumberAttribute("width",0)}set height(e){this.setNumberAttribute("height",e)}get height(){return this.getNumberAttribute("height",0)}connectedCallback(){try{this.rootElement().appendChild(w1.content.cloneNode(!0)),this.errorCloseButton().addEventListener("click",()=>{this.clearErrors()}),this.clearErrors(),g1(this),setTimeout(()=>{try{this.isInitialized||(this.parametersChanged(),this.isInitialized=!0)}catch(e){this.displayError(e instanceof Error?e.message:String(e))}},1)}catch(e){this.displayError(e instanceof Error?e.message:String(e))}}contentParent(){let e=this.rootElement().querySelector(".content");if(e===null)throw new Error("Cannot find content parent");return e}clearContent(){let e=this.contentParent();for(;e.firstChild;)e.firstChild.remove()}findElement(e){let i=this.rootElement().querySelector(e);if(i===null)throw new Error(`Cannot find element '${e}'`);return i}parametersChanged(){}setParameters(e){_f(this,e);try{this.parametersChanged()}catch(i){this.displayError(i instanceof Error?i.message:String(i))}}evaluateDefinition(){return Mr(this)}isBusy(){return!1}displayError(e){try{let i=this.errorRoot(),r=this.errorContentParent();i.hidden=!1,r.innerText=e+`

`+r.innerText}catch(i){let r=i instanceof Error?i.message:String(i);console.log(`Error: ${e}.

The error is displayed in the console because of the following: ${r}`)}}clearErrors(){try{this.errorContentParent().innerText="",this.errorRoot().hidden=!0}catch(e){let i=e instanceof Error?e.message:String(e);console.log(`Error while clearing the errors: ${i}`)}}errorRoot(){let e=this.rootElement().querySelector(".error-root");if(e===null)throw new Error("Error root element does not exist");return e}errorContentParent(){let e=this.rootElement().querySelector(".error-content");if(e===null)throw new Error("Error content element does not exist");return e}errorCloseButton(){let e=this.rootElement().querySelector(".close-button");if(e===null)throw new Error("Error close button element does not exist");return e}getNumberAttribute(e,i=0){return bf(this,e,i)}setNumberAttribute(e,i){b1(this,e,i)}getStringAttribute(e,i){return Gl(this,e,i)}setStringAttribute(e,i){v1(this,e,i)}getBooleAttribute(e){return ia(this,e)}setBooleAttribute(e,i){y1(this,e,i)}};var gi=class extends ra{constructor(){super(),this.root=this.attachShadow({mode:"open"})}rootElement(){return this.root}adoptStyles(t){let e=new CSSStyleSheet;e.replaceSync(t),this.root.adoptedStyleSheets=[e]}};var K2={strings:["unit","unitx","unity","unitz","background","axisColorsX","axisColorsY","axisColorsZ","gridColor","ambientColor","labelColor"],booleans:["axis","grid","orthographic","hideLabels","autoRotation"],numbers:["axisSize","ambientIntensity","gridSize","gridDivisions","cameraNear","cameraFar","cameraX","cameraY","cameraZ","secondsPerRotation"]},M1=He(We,K2),J2=` 
  .content{ display: inline; }`,sa=class extends gi{constructor(){super(),this.adoptStyles(J2)}connectedCallback(){super.connectedCallback(),this.space=new No(this.contentParent(),this.spaceOptions())}attributeChangedCallback(t,e,i){try{switch(t){case"unit":{this.unit=ye(i);break}case"unitx":{this.unitX=ye(i);break}case"unity":{this.unitY=ye(i);break}case"unitz":{this.unitZ=ye(i);break}}}catch(r){this.displayError(r instanceof Error?r.message:String(r))}}parametersChanged(){this.space!==void 0&&(this.fetchedData=this.evaluateDefinition(),this.loadData(this.space))}kind(){let t=this.getAttribute("kind");if(t===null)return"scene";if(t==="scene"||t==="animation"||t==="stateful-animation")return t;throw new Error(`cannot set kind '${t}' on PacioliControlsComponent. Valid kinds are 'scene', 'animation' or 'stateful-animation'`)}isAnimation(){let t=this.kind();return t==="animation"||t==="stateful-animation"}spaceOptions(){return{unitX:this.unitX||this.unit||ye("metre"),unitY:this.unitY||this.unit||ye("metre"),unitZ:this.unitZ||this.unit||ye("metre"),...ze(this,M1)}}reset(){this.space&&!this.space.isRunning()&&this.loadData(this.space)}isBusy(){return this.isRunning()??!1}isRunning(){return this.space&&this.space.isRunning()}setRunning(t){this.space&&this.space.setRunning(t)}step(){this.space&&!this.space.isRunning()&&this.space.updateScene()}openImage(t){let i=this.findElement("canvas").toDataURL("image/png");if(t===void 0)window.open(i,"_blank");else{let r=document.createElement("a");r.href=i,r.download=`${t}.png`,r.click()}}loadData(t){this.fetchedData&&(Q2(t,this.fetchedData,this.kind()),t.draw())}};sa.observedAttributes=Ge(M1);function Q2(n,t,e){switch(e){case"scene":{if(t.kind==="tuple")if(t.length===7)n.loadScene(t);else throw new Se('Invalid scene. Could it be an animation? In that case add kind="animation" or kind="stateful-animation"');else throw new Se(`Cannot load scene. Expected a tuple but got a ${e}`);break}case"animation":{n.loadAnimation(t);break}case"stateful-animation":{n.loadStatefulAnimation(t);break}}}customElements.define("pacioli-scene",sa);var S1=document.createElement("template");S1.innerHTML=`
  <style>
   
    :host {
      display: block;
    }
    
    .content {
      display: flex;
      flex-direction: row;
      gap: 8pt;
      align-items: left;
      flex-wrap: wrap;
      padding: 8pt;
    }

    .animation {
      display: flex;
      flex-direction: row;
      gap: 8pt;
      flex-wrap: wrap;
    }

    .configuration {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      gap: 8pt;
    }

    button {
      width: 80pt;
    }
    
    input[type="checkbox"]
    {
        vertical-align: middle;
        margin-right: 0pt;
    }
  </style>

  <div class="configuration" part="configuration">
    <label class="axis">
      <input type="checkbox" part="input axis"></input>
      axis
    </label>
    <label class="grid">
      <input type="checkbox" part="input grid"></input>
      grid
    </label>
    <label class="labels">
      <input type="checkbox" part="input labels"></input>
      labels
    </label>
    <label class="rotate">
      <input type="checkbox" part="input rotate"></input>
      rotate
    </label>
  </div>
  
  <div class="animation" part="animation">
    <button class="run" part="button run">Run</button>
    <button class="step" part="button step">Step</button>
    <button class="reset" part="button reset">Reset</button>
    <button class="snapshot" part="button snapshot">Snapshot</button>
  </div>
`;var Wl=class Wl extends gi{attributeChangedCallback(t,e,i){switch(t){case"for":{this.isConnected&&this.updateControls();break}}}connectedCallback(){super.connectedCallback(),this.contentParent().appendChild(S1.content.cloneNode(!0)),this.addEventListeners(),setTimeout(()=>{this.updateControls()},1)}sceneElements(){let t=[];for(let e of na(this))e.nodeName==="PACIOLI-SCENE"&&t.push(e);return t}addEventListeners(){ts(this.animationButton('[part="button run"]'),()=>{this.startButtonClicked()}),ts(this.animationButton('[part="button step"]'),()=>{this.stepButtonClicked()}),ts(this.animationButton('[part="button reset"]'),()=>{this.resetButtonClicked()}),Hl(this.configurationLabel(".axis"),t=>{this.axisCheckBoxClicked(t)}),Hl(this.configurationLabel(".grid"),t=>{this.gridCheckBoxClicked(t)}),Hl(this.configurationLabel(".labels"),t=>{this.labelsCheckBoxClicked(t)}),Hl(this.configurationLabel(".rotate"),t=>{this.autoRotateCheckboxClicked(t)}),ts(this.animationButton(".snapshot"),()=>{this.snapshotButtonClicked()})}startButtonClicked(){for(let t of this.sceneElements())try{let e=t.isRunning();e!==void 0&&(t.setRunning(!e),this.updateControls())}catch(e){t.displayError(e instanceof Error?e.message:String(e))}}stepButtonClicked(){for(let t of this.sceneElements())try{t.step(),this.updateControls()}catch(e){t.displayError(e instanceof Error?e.message:String(e))}}resetButtonClicked(){for(let t of this.sceneElements())try{t.reset(),this.updateControls()}catch(e){t.displayError(e instanceof Error?e.message:String(e))}}axisCheckBoxClicked(t){for(let e of this.sceneElements())if(e.space)try{t?e.space.showAxis():e.space.hideAxis()}catch(i){e.displayError(i instanceof Error?i.message:String(i))}}labelsCheckBoxClicked(t){for(let e of this.sceneElements())if(e.space)try{t?e.space.showLabels():e.space.hideLabels()}catch(i){e.displayError(i instanceof Error?i.message:String(i))}}gridCheckBoxClicked(t){for(let e of this.sceneElements())if(e.space)try{t?e.space.showGrid():e.space.hideGrid()}catch(i){e.displayError(i instanceof Error?i.message:String(i))}}autoRotateCheckboxClicked(t){for(let e of this.sceneElements())if(e.space)try{t?e.space.startAutoRotation(Wl.SECONDS_PER_ROTATION):e.space.stopAutoRotation()}catch(i){e.displayError(i instanceof Error?i.message:String(i))}}snapshotButtonClicked(){let t=this.sceneElements();t.length===0&&alert("No scene to take snapshot of");for(let e of t)e.openImage(e.id)}updateControls(){let t=this.animationButton(".run"),e=this.animationButton(".step"),i=this.animationButton(".reset"),r=this.sceneElements(),s=r.length===0?void 0:r[0];if(s?.space){let o=s.space;if(this.configurationCheckbox(".axis").checked=o.hasAxis(),this.configurationCheckbox(".grid").checked=o.hasGrid(),this.configurationCheckbox(".labels").checked=o.hasLabels(),this.configurationCheckbox(".rotate").checked=o.autoRotateSpeed()>0,s.isAnimation()){let a=o.isRunning();t.style.display="",e.style.display="",i.style.display="",t.innerText=a?"Pause":"Run",e.innerText="Step "+o.runningTime().toFixed(2)+"s",t.disabled=!1,e.disabled=a,i.disabled=a}else t.style.display="none",e.style.display="none",i.style.display="none"}else t.style.display="",e.style.display="",i.style.display="",t.disabled=!1,e.disabled=!1,i.disabled=!1}animationButton(t){return this.findElement(t)}configurationLabel(t){return this.findElement(`.configuration ${t}`)}configurationCheckbox(t){return this.configurationLabel(t).children[0]}};Wl.observedAttributes=["for"],Wl.SECONDS_PER_ROTATION=30;var Xl=Wl;customElements.define("pacioli-controls",Xl);var E1=document.createElement("template");E1.innerHTML=`
  <style>

    :host {
      display: block;
    }
    
    .content {
      padding: 8pt;
    }

    .apply {
      width: 80pt;
      margin-top: 8pt;
    }

    tr {
      padding: 4pt;
    }

    td {
      white-space: nowrap
    }
  </style>

  <table class="parameters" part="parameters"></table>

  <button class="apply" part="apply">Apply</button>
`;var oa=class extends gi{attributeChangedCallback(t,e,i){try{switch(t){case"for":{this.isConnected&&(this.removeTableRows(),this.createAndAppendTableRows());break}}}catch(r){this.displayError(r instanceof Error?r.message:String(r))}}connectedCallback(){try{super.connectedCallback(),this.contentParent().className="content",this.contentParent().appendChild(E1.content.cloneNode(!0)),setTimeout(()=>{try{this.findElement(".apply").addEventListener("click",()=>{this.applyButtonClicked()}),this.createAndAppendTableRows()}catch(t){this.displayError(t instanceof Error?t.message:String(t))}},1)}catch(t){this.displayError(t instanceof Error?t.message:String(t))}}createAndAppendTableRows(){this.targets=this.createTargetsInfo(),nP(this.tableElement(),this.targets)}removeTableRows(){for(;this.tableElement().rows.length>0;)this.tableElement().deleteRow(0);this.targets=void 0}createTargetsInfo(){let t=!this.hasAttribute("calm"),e=[];for(let i of na(this)){let r=gf(i).map(o=>fm(o)),s=eP(r,t,()=>{this.applyButtonClicked()});e.push({element:i,inputs:s})}return e}applyButtonClicked(){try{for(let t of this.targets??[])_f(t.element,t.inputs.map(e=>e.parameter.type==="boole"?e.element.checked?"true":"false":e.element.value))}catch(t){this.displayError(t instanceof Error?t.message:String(t))}}tableElement(){return this.findElement(".parameters")}};oa.observedAttributes=["for"];var tP=!0;function eP(n,t,e){return n.map(i=>{let r=document.createElement("input");return r.className="pacioli-controls-input",i.type==="boole"?(r.checked=i.value==="true",r.type="checkbox"):(r.value=i.type==="number"?i.value.trim():i.value,r.type=i.type),e&&(t&&i.type==="boole"&&r.addEventListener("change",s=>{tP&&(s.preventDefault(),e())}),r.addEventListener("keypress",s=>{s.key==="Enter"&&(s.preventDefault(),e())})),{parameter:i,element:r}})}function nP(n,t){for(let e of t)for(let i of e.inputs){let r=document.createElement("tr"),s=document.createElement("td"),o=document.createElement("td"),a=document.createElement("td");switch(s.innerText=i.parameter.label,o.appendChild(i.element),i.parameter.type){case"string":{a.innerText="";break}case"boole":{a.innerText="";break}case"number":{a.innerText=i.parameter.pacioliUnit.toText();break}}r.appendChild(s),r.appendChild(o),r.appendChild(a),n.appendChild(r)}}customElements.define("pacioli-inputs",oa);var vn={strings:["zero"],booleans:["raw","exponential","ascii","clipboard"],numbers:["decimals"]},Ji=class extends gi{get decimals(){return this.getNumberAttribute("decimals")}set decimals(t){this.setNumberAttribute("decimals",t)}get zero(){return this.getStringAttribute("zero")}set zero(t){this.setStringAttribute("zero",t)}get raw(){return this.getBooleAttribute("raw")}set raw(t){this.setBooleAttribute("raw",t)}get exponential(){return this.getBooleAttribute("exponential")}set exponential(t){this.setBooleAttribute("exponential",t)}get ascii(){return this.getBooleAttribute("ascii")}set ascii(t){this.setBooleAttribute("ascii",t)}get clipboard(){return this.getBooleAttribute("clipboard")}set clipboard(t){this.setBooleAttribute("clipboard",t)}};var Qi={strings:["margin"],booleans:["nopopup","notooltip"],numbers:[]},_i=class extends Ji{get margin(){return this.getStringAttribute("margin")}set margin(t){this.setStringAttribute("margin",t)}get nopopup(){return this.getBooleAttribute("nopopup")}set nopopup(t){this.setBooleAttribute("nopopup",t)}get notooltip(){return this.getBooleAttribute("notooltip")}set notooltip(t){this.setBooleAttribute("notooltip",t)}attributeChangedCallback(t,e,i){try{this.data!==void 0&&(t==="definition"&&(this.data=this.evaluateDefinition()),this.drawChart(this.data))}catch(r){this.displayError(r instanceof Error?r.message:String(r))}}parametersChanged(){this.data=this.evaluateDefinition(),this.drawChart(this.data)}};var iP={strings:["label","xlabel","unit","xunit","yunit"],booleans:["smooth","rotate"],numbers:["norm","ylower","yupper","xticks","yticks"]},dm=He(We,vn,Qi,iP),rP=`

.data {
  stroke: steelblue;
  stroke-width: 1;
  fill: none;
}
    
.axis {
  shape-rendering: crispEdges;
}

.axis text {
  font-size: 10pt;
}

.axis path,
.axis line {
  stroke-opacity: .5;
  stroke: lightgrey;
}

.x.axis path {
  display: none;
}

.dot {
  fill: lightblue !important ;
  stroke: darkgray;
}
`,aa=class extends _i{get unit(){return this.getStringAttribute("unit")}set unit(t){this.setStringAttribute("unit",t)}get xunit(){return this.getStringAttribute("xunit")}set xunit(t){this.setStringAttribute("xunit",t)}get yunit(){return this.getStringAttribute("yunit")}set yunit(t){this.setStringAttribute("yunit",t)}get ylower(){return this.getNumberAttribute("ylower",0)}set ylower(t){this.setNumberAttribute("ylower",t)}get yupper(){return this.getNumberAttribute("yupper",1)}set yupper(t){this.setNumberAttribute("yupper",t)}get smooth(){return this.getBooleAttribute("smooth")}set smooth(t){this.setBooleAttribute("smooth",t)}constructor(){super(),this.adoptStyles(rP)}drawChart(t){this.clearContent(),this.clearErrors();let e={...tn(this,dm),...ze(this,dm)};this.chart=new $o(t,hn.si(),e);let i=this.chart.clickHandler;this.chart.clickHandler=r=>{this.dispatchEvent(r),!this.nopopup&&i&&i(r)},this.notooltip&&(this.chart.tooltipText=void 0),this.chart.draw(this.contentParent())}};aa.observedAttributes=Ge(dm);customElements.define("pacioli-line-chart",aa);var sP={strings:["xlabel","ylabel","unit"],booleans:[],numbers:["ylower","yupper","padding"]},pm=He(We,vn,Qi,sP),oP=` 
  .bar {
    fill: steelblue;
  }
  .bar:hover {
    fill: brown;
  }`,la=class extends _i{get xlabel(){return this.getStringAttribute("xlabel","")}set xlabel(t){this.setStringAttribute("xlabel",t)}get ylabel(){return this.getStringAttribute("ylabel","")}set ylabel(t){this.setStringAttribute("ylabel",t)}get unit(){return this.getStringAttribute("unit")}set unit(t){this.setStringAttribute("unit",t)}get ylower(){return this.getNumberAttribute("ylower",0)}set ylower(t){this.setNumberAttribute("ylower",t)}get yupper(){return this.getNumberAttribute("yupper",1)}set yupper(t){this.setNumberAttribute("yupper",t)}get padding(){return this.getNumberAttribute("padding",1)}set padding(t){this.setNumberAttribute("padding",t)}constructor(){super(),this.adoptStyles(oP)}drawChart(t){this.clearContent(),this.clearErrors();let e={...tn(this,pm),...ze(this,pm)},i=new Yo(t,hn.si(),e),r=i.clickHandler;i.clickHandler=s=>{this.dispatchEvent(s),!this.nopopup&&r&&r(s)},this.notooltip&&(i.tooltipText=void 0),this.chart=i,this.chart.draw(this.contentParent())}};la.observedAttributes=Ge(pm);customElements.define("pacioli-bar-chart",la);var aP={strings:["unit","xlabel","ylabel","heuristic"],booleans:[],numbers:["bins","lower","upper","gap","ylower","yupper","xticks","yticks"]},mm=He(We,vn,Qi,aP),lP=` 

.axis {
  shape-rendering: crispEdges;
}

.bar {
  fill: steelblue;
}

.bar:hover {
  fill: brown;
}

.axis text {
  font-size: 10pt;
}

.axis path,
.axis line {
  stroke-opacity: .5;
  stroke: lightgrey;
}

.x.axis path {
  display: none;
}

  `,ca=class extends _i{get xlabel(){return this.getStringAttribute("xlabel","")}set xlabel(t){this.setStringAttribute("xlabel",t)}get ylabel(){return this.getStringAttribute("ylabel","")}set ylabel(t){this.setStringAttribute("ylabel",t)}get unit(){return this.getStringAttribute("unit")}set unit(t){this.setStringAttribute("unit",t)}get heuristic(){return this.getStringAttribute("heuristic")}set heuristic(t){this.setStringAttribute("heuristic",t)}get lower(){return this.getNumberAttribute("lower",0)}set lower(t){this.setNumberAttribute("lower",t)}get gap(){return this.getNumberAttribute("gap",0)}set gap(t){this.setNumberAttribute("gap",t)}get yupper(){return this.getNumberAttribute("yupper",1)}set yupper(t){this.setNumberAttribute("yupper",t)}constructor(){super(),this.adoptStyles(lP)}drawChart(t){this.clearContent(),this.clearErrors();let e={...tn(this,mm),...ze(this,mm)};this.chart=new Ko(t,hn.si(),e);let i=this.chart.clickHandler;this.chart.clickHandler=r=>{this.dispatchEvent(r),!this.nopopup&&i&&i(r)},this.notooltip&&(this.chart.tooltipText=void 0),this.chart.draw(this.contentParent())}};ca.observedAttributes=Ge(mm);customElements.define("pacioli-histogram",ca);var vf=class extends ra{constructor(){super(...arguments);this.parentDiv=document.createElement("div")}connectedCallback(){this.rootElement().appendChild(this.contentParent())}rootElement(){return this}contentParent(){return this.parentDiv}clearContent(){let e=this.contentParent();for(;e.firstChild;)e.firstChild.remove()}findElement(e){let i=this.rootElement().querySelector(e);if(i===null)throw new Error(`Cannot find element '${e}'`);return i}};var T1=document.createElement("template");T1.innerHTML=`
  <style>
    .pacioli-controls-animation {
      background: var(--bg-color);
    }

    .pacioli-controls-configuration {
      background: var(--bg-color);
    }
  </style>
  <div class="buttons">
    <button class="d3">d3</button>
    <button class="sturges">Sturges</button>
    <button class="freedman-diaconis">Freedman-Diaconis</button>
    <button class="custom">Custom</button>
  </div>
  <div class="inputs">
    <label class="bins">nr. bins
      <input type="number"></input>
    </label>
    <label class="lower">lower
      <input type="number"></input>
    </label>
    <label class="upper">upper
      <input type="number"></input>
    </label>
  </div>
`;var ua=class extends vf{connectedCallback(){super.connectedCallback(),this.contentParent().appendChild(T1.content.cloneNode(!0)),this.contentParent().className="pacioli histogram options",this.addEventListeners(),setTimeout(()=>{this.updateInputs()},1)}histogramElement(){let t=na(this);return t.length>0?t[0]:void 0}addEventListeners(){let t=[[".bins input","bins"],[".lower input","lower"],[".upper input","upper"]];for(let[i,r]of t)_1(this.inputElement(i),s=>{s===""?this.histogramElement()?.removeAttribute(r):this.histogramElement()?.setAttribute(r,s)});ts(this.buttonElement(".custom"),()=>{let i=this.inputElement(".bins input").value;i===""?this.histogramElement()?.removeAttribute("bins"):this.histogramElement()?.setAttribute("bins",i)});let e=[[".d3","d3"],[".sturges","sturges"],[".freedman-diaconis","freedman-diaconis"]];for(let[i,r]of e)ts(this.buttonElement(i),()=>{this.histogramElement()?.removeAttribute("bins"),this.histogramElement()?.setAttribute("heuristic",r)})}updateInputs(){let t=this.inputElement(".bins input"),e=this.inputElement(".lower input"),i=this.inputElement(".upper input"),r=this.histogramElement();if(r){let s=r.getAttribute("nrBins");s!==null&&(t.value=s);let o=r.getAttribute("lower");o!==null&&(e.value=o);let a=r.getAttribute("upper");a!==null&&(i.value=a)}}inputElement(t){return this.findElement(t)}buttonElement(t){return this.findElement(t)}};ua.observedAttributes=["for"];customElements.define("pacioli-histogram-options",ua);var cP={strings:["unit","label"],booleans:[],numbers:["radius","labelOffset"]},xm=He(We,vn,Qi,cP),uP=`

`,ha=class extends _i{get label(){return this.getStringAttribute("label","")}set label(t){this.setStringAttribute("label",t)}get unit(){return this.getStringAttribute("unit")}set unit(t){this.setStringAttribute("unit",t)}get radius(){return this.getNumberAttribute("radius",0)}set radius(t){this.setNumberAttribute("radius",t)}constructor(){super(),this.adoptStyles(uP)}drawChart(t){this.clearContent(),this.clearErrors();let e={...tn(this,xm),...ze(this,xm)};this.chart=new Zo(t,hn.si(),e);let i=this.chart.clickHandler;this.chart.clickHandler=r=>{this.dispatchEvent(r),!this.nopopup&&i&&i(r)},this.notooltip&&(this.chart.tooltipText=void 0),this.chart.draw(this.contentParent())}};ha.observedAttributes=Ge(xm);customElements.define("pacioli-pie-chart",ha);var hP={strings:["label","xunit","yunit"],booleans:["trendline"],numbers:["xlower","xupper","ylower","yupper","xticks","yticks","radius"]},gm=He(We,vn,Qi,hP),fP=`

.axis {
  shape-rendering: crispEdges;
}

.axis text {
  font-size: 10pt;
}

.axis path,
.axis line {
  stroke-opacity: .5;
  stroke: lightgrey;
}


.dot {
    fill: lightblue !important ;
    stroke: darkgray;
}`,fa=class extends _i{get xunit(){return this.getStringAttribute("xunit","")}set xunit(t){this.setStringAttribute("xunit",t)}get yunit(){return this.getStringAttribute("yunit","")}set yunit(t){this.setStringAttribute("yunit",t)}get xlower(){return this.getNumberAttribute("xlower",0)}set xlower(t){this.setNumberAttribute("xlower",t)}get xupper(){return this.getNumberAttribute("xupper",1)}set xupper(t){this.setNumberAttribute("xupper",t)}get ylower(){return this.getNumberAttribute("ylower",0)}set ylower(t){this.setNumberAttribute("ylower",t)}get yupper(){return this.getNumberAttribute("yupper",1)}set yupper(t){this.setNumberAttribute("yupper",t)}constructor(){super(),this.adoptStyles(fP)}drawChart(t){this.clearContent(),this.clearErrors();let e={...tn(this,gm),...ze(this,gm)};this.chart=new jo(t,hn.si(),e);let i=this.chart.clickHandler;this.chart.clickHandler=r=>{this.dispatchEvent(r),!this.nopopup&&i&&i(r)},this.notooltip&&(this.chart.tooltipText=void 0),this.chart.draw(this.contentParent())}};fa.observedAttributes=Ge(gm);customElements.define("pacioli-scatter-plot",fa);var dP={strings:[],booleans:["nopopup","notooltip"],numbers:[]},_m=He(We,dP),pP="",da=class extends gi{get nopopup(){return this.getBooleAttribute("nopopup")}set nopopup(t){this.setBooleAttribute("nopopup",t)}get notooltip(){return this.getBooleAttribute("notooltip")}set notooltip(t){this.setBooleAttribute("notooltip",t)}constructor(){super(),this.adoptStyles(pP)}attributeChangedCallback(t,e,i){try{this.data!==void 0&&(t==="definition"&&(this.data=this.evaluateDefinition()),this.drawChart(this.data))}catch(r){this.displayError(r instanceof Error?r.message:String(r))}}parametersChanged(){this.data=this.evaluateDefinition(),this.drawChart(this.data)}drawChart(t){this.clearContent();let e={...tn(this,_m),...ze(this,_m)},i=new Jo(t,e),r=i.clickHandler;i.clickHandler=s=>{this.dispatchEvent(s),!this.nopopup&&r&&r(s)},this.notooltip&&(i.tooltipText=void 0),this.chart=i,this.chart.draw(this.contentParent())}};da.observedAttributes=Ge(_m);customElements.define("pacioli-wordcloud",da);var mP={strings:[],booleans:["totals"],numbers:[]},bm=He(We,vn,mP),xP=`
.pacioli-table {

border-spacing: 0;
border-collapse: collapse;

tr {
   height: 28px;
}

td {
  border-bottom: solid lightgrey;
}

th {
  border-width: 1px 1px 1px 1px;
  padding-left: 1em;
  text-align: left;
}

td.key {
  padding-left: 1em;
  padding-right: 0.25em;
  border-width: 1px 1px 1px 1px;
}

td.value {
  padding-left: 1em;
  border-width: 1px 0px 1px 1px;
  text-align: right;
}

td.unit {
  padding-left: 0.25em;
  padding-right: 0.25em;
  border-width: 1px 1px 1px 0px;
  text-align: left;
  white-space: nowrap;
}

td.total {
  font-weight: bold;
}
}
`,pa=class extends Ji{constructor(){super(),this.adoptStyles(xP)}attributeChangedCallback(t,e,i){try{this.data!==void 0&&(t==="definition"&&(this.data=this.evaluateDefinition()),this.drawTable(this.data))}catch(r){this.displayError(r instanceof Error?r.message:String(r))}}parametersChanged(){this.data=this.evaluateDefinition(),this.drawTable(this.data)}drawTable(t){this.clearContent(),this.clearErrors();let e={...tn(this,bm),...ze(this,bm)};this.contentParent().appendChild(Bi(t,e))}};pa.observedAttributes=Ge(bm);customElements.define("pacioli-value",pa);var gP={strings:[],booleans:["nozerorows","totals"],numbers:[]},vm=He(We,vn,gP);function tr(n){return new Se(`Unexpected data for table. ${n}

${_P}`)}var _P=`Valid chart data for a table is 
  - a list of (number, number) pairs
  - a pair of number lists
  - a pair of number vectors
  - a vector
  - a list of numbers`,bP=` 
table {
  border-spacing: 0;
  border-collapse: collapse;
}

tr {
   height: 28px;
}

td {
  border-bottom: solid lightgrey;
}

th {
  border-width: 1px 1px 1px 1px;
  padding-left: 1em;
  text-align: left;
}

td.key {
  padding-left: 1em;
  padding-right: 0.25em;
  border-width: 1px 1px 1px 1px;
}

td.value {
  padding-left: 1em;
  border-width: 1px 0px 1px 1px;
  text-align: right;
}

td.unit {
  padding-left: 0.25em;
  padding-right: 0.25em;
  border-width: 1px 1px 1px 0px;
  text-align: left;
  white-space: nowrap;
}

td.total {
  font-weight: bold;
}
`,ma=class extends Ji{get totals(){return this.getBooleAttribute("totals")}set totals(t){this.setBooleAttribute("totals",t)}get nozerorows(){return this.getBooleAttribute("nozerorows")}set nozerorows(t){this.setBooleAttribute("nozerorows",t)}constructor(){super(),this.adoptStyles(bP)}attributeChangedCallback(t,e,i){try{this.columns!==void 0&&(t==="definition"&&(this.columns=this.collectColumns()),this.drawTable(this.columns))}catch(r){this.displayError(r instanceof Error?r.message:String(r))}}parametersChanged(){this.columns=this.collectColumns(),this.columns!==void 0&&this.columns.length>0&&this.drawTable(this.columns)}collectColumns(){return[...yP(this),...vP(this)]}drawTable(t){this.clearContent(),this.clearErrors();let e={...tn(this,vm),...ze(this,vm)};this.contentParent().appendChild(pc(t,e))}};ma.observedAttributes=Ge(vm);function vP(n){let t=[];for(let e of n.children)if(e.nodeName==="COLUMN"){let i=e,r=Gl(i,"header","No 'header' attribute"),s=i.hasAttribute("decimals")?bf(i,"decimals"):void 0,o=ia(i,"raw"),a=ia(i,"exponential"),l=ia(i,"totals"),c=Gl(i,"unit"),h=c===void 0?void 0:ye(c),u=Mr(i);if(u.kind!=="matrix"&&u.kind!=="list")throw tr(`Invalid column '${r}'. Expected a matrix or a list, got a '${u.kind}'`);t.push({header:r,value:u,unit:h,decimals:s,raw:o,exponential:a,showTotal:l})}return t}function yP(n){return n.hasAttribute("definition")?wP(Mr(n)):[]}function wP(n){if(n.kind==="tuple"||n.kind==="list")return n.map(e=>{if(e.kind==="tuple")return MP(e);throw tr(`Invalid column. Expected a tuple, got a '${e.kind}'`)});throw tr(`Expected a tuple or list of columns, got a '${n.kind}'`)}function MP(n){let t=n.items;if(t.length<2||t.length>5)throw tr(`Invalid column. Expected a (string, value, ...) tuple, got ${t.length.toString()} tuple elements instead of 2 to 5.`);if(t[0].kind!=="string")throw tr(`Invalid column. Expected a (string, value, ...) tuple, but the first tuple element is a '${t[0].kind}'.`);let e=t[0].value;if(t[1].kind!=="matrix"&&t[1].kind!=="list")throw tr(`Column '${e}'' is invalid. Expected a vector or list value, but the second tuple element is a '${t[1].kind}'.`);try{let i=t.length>2?SP(t[2]):void 0,r=t.length>3?EP(t[3]):void 0,s=t.length>4?TP(t[4]):void 0;return{header:t[0].value,value:t[1],decimals:i,showTotal:r,total:s}}catch(i){throw tr(`Error in column '${e}': ${i instanceof Error?i.message:String(i)}`)}}function SP(n){if(n.kind==="matrix")return n.getNum(0,0);if(n.kind==="maybe"){let t=n.value;if(t===void 0)return;if(t.kind==="matrix")return t.getNum(0,0)}throw tr(`Invalid decimals. Expected a number or a maybe number, got a '${n.kind}'`)}function EP(n){if(n.kind==="boole")return n.value;if(n.kind==="maybe"){let t=n.value;if(t===void 0)return;if(t.kind==="boole")return t.value}throw tr(`Invalid show totals value. Expected a boole or a maybe, got a '${n.kind}'`)}function TP(n){if(n.kind==="matrix")return n;if(n.kind==="maybe"){let t=n.value;if(t===void 0||t.kind==="matrix")return t}throw tr(`Invalid total. Expected a number, got a '${n.kind}'`)}customElements.define("pacioli-table",ma);var ql=class{constructor(t,e,i,r={}){this.cells=t;this.rowNames=e;this.columnNames=i;this.options=r}static fromMatrix(t,e){return AP(t,e)}cellOptions(){return{zeroString:this.options.zero,omitDecimals:this.options.raw===!0||!1,nrDecimals:this.options.decimals??ni,exponential:this.options.exponential===!0||!1}}stringifiedCells(){let t=[];if(this.cells.length===0)return t;let e=this.cellOptions(),i=this.cells.length,r=this.cells[0].length;for(let s=0;s<i;s++){let o=[];for(let a=0;a<r;a++){let l=this.cells[s][a],c=wa(l,e),h=l.magnitude.isZero()?"":l.unit.toText();o.push({num:l,magnitude:c,unit:h})}t.push(o)}return t}rowHeaders(t){return this.rowNames.map(e=>{if(e.names.length===0)return"";let i=t?` [${e.unit.toText()}]`:"";return e.names.join(",")+i})}columnHeaders(t){return this.columnNames.map(e=>{if(e.names.length===0)return"";let i=t?` [${e.unit.toText()}]`:"";return e.names.join(",")+i})}dom(){return RP(this.stringifiedCells(),this.rowHeaders(this.options.headerunits===!0),this.columnHeaders(this.options.headerunits===!0),this.options.headers===!0,this.options.evenwidth===!0,this.options.nounits!==!0,this.options.width)}ascii(){return CP(this.stringifiedCells(),this.rowHeaders(this.options.headerunits===!0),this.columnHeaders(this.options.headerunits===!0),this.options.headers===!0,this.options.evenwidth===!0,this.options.nounits!==!0)}clipboardText(){return"TODO: clipboardText for MatrixBuilder"}};function AP(n,t){let e=[],i=n.shape,r=i.nrRows(),s=i.nrColumns();if(r===0||s===0)throw new Error("No rows and columns?");{let o=oe(n.numbers);for(let a=0;a<r;a++){let l=[];for(let c=0;c<s;c++){let h=o[a][c],u=jt.fromNumber(h,i.unitAt(a,c));l.push(u)}e.push(l)}}return new ql(e,i.rowIndices(),i.columnIndices(),t)}function CP(n,t,e,i,r,s){let o=n.length,a=o===0?0:n[0].length;if(o===0||a===0)return"";let l=e.map(p=>0),c=e.map(p=>0);for(let p of n)for(let[m,b]of p.entries())l[m]=Math.max(l[m],b.magnitude.length),c[m]=Math.max(c[m],b.unit.length);let h=e.map((p,m)=>{let b=i?p.length:0;return s?Math.max(b,l[m]+c[m]+1):Math.max(b,l[m])});r&&h.fill(h.reduce((p,m)=>Math.max(p,m),0));let u=t.map(p=>p.length).reduce((p,m)=>Math.max(p,m),0),f="";if(i){f+="".padStart(u);let p=e.map((m,b)=>m.padEnd(h[b]));f+=" "+p.join(" ")+`
`}for(let[p,m]of n.entries()){let b=[];i&&b.push(t[p].padEnd(u));for(let[v,g]of m.entries()){let y=s?h[v]-c[v]-1:h[v],P=c[v];b.push(g.magnitude.padStart(y)),s&&b.push(g.unit.padEnd(P))}f+=b.join(" ")+`
`}return f}function RP(n,t,e,i,r,s,o){let a=document.createElement("table");if(a.className=r?"fixed":"",a.part="table",o!==void 0&&(a.style.width=`${o.toString()}px`),i){let c=document.createElement("thead"),h=document.createElement("tr");h.part="header row";let u=document.createElement("th");u.className="key",u.part="header key",u.innerHTML="",h.appendChild(u);for(let f of e){let p=document.createElement("th");p.className="value",p.part="header value",p.innerHTML=f,s&&(p.colSpan=2),h.appendChild(p)}a.appendChild(c),c.appendChild(h)}let l=document.createElement("tbody");a.appendChild(l);for(let[c,h]of n.entries()){let u=document.createElement("tr");if(u.part="body row",i){let f=document.createElement("th");f.className="key",f.part="body key",f.innerHTML=t[c],u.appendChild(f)}for(let f of h){let p=document.createElement("td");if(p.className="value",p.part="body value",p.innerHTML=f.magnitude,u.appendChild(p),s){let m=document.createElement("td");m.className="unit",m.part="body unit",m.appendChild(document.createTextNode(f.unit)),u.appendChild(m)}}l.appendChild(u)}return a}var PP=`
table {
  border-spacing: 0;
  border-collapse: collapse;
}

.fixed {
  table-layout: fixed;
}

tr {
   height: 24pt;
}

th.value {
   height: 24pt;
}

td, th {
  border-bottom: solid lightgrey;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

th {
  border-width: 1px 1px 1px 1px;
  padding-left: 8pt;
  text-align: left;
  white-space: nowrap;
  font-weight: normal;
}

td.key {
  padding-left: 8pt;
  padding-right: 8pt;
  border-width: 1px 1px 1px 1px;
}

td.value {
  padding-left: 8pt;
  border-width: 1px 0px 1px 1px;
  text-align: right;
  white-space: nowrap;
}

td.unit {
  padding-left: 2pt;
  padding-right: 8pt;
  border-width: 1px 1px 1px 0px;
  text-align: left;
  white-space: nowrap;
}
`,IP={strings:["order"],booleans:["headers","headerunits","nounits","evenwidth"],numbers:[]},ym=He(We,vn,IP);function DP(n){return new Se(`Invalid matrix for pacioli-matrix. ${n}`)}var xa=class extends Ji{get headers(){return this.getBooleAttribute("headers")}set headers(t){this.setBooleAttribute("headers",t)}get evenwidth(){return this.getBooleAttribute("evenwidth")}set evenwidth(t){this.setBooleAttribute("evenwidth",t)}get order(){return this.getAttribute("order")??void 0}set order(t){this.setStringAttribute("order",t)}get nounits(){return this.getBooleAttribute("nounits")}set nounits(t){this.setBooleAttribute("nounits",t)}get headerunits(){return this.getBooleAttribute("headerunits")}set headerunits(t){this.setBooleAttribute("headerunits",t)}constructor(){super(),this.adoptStyles(PP)}attributeChangedCallback(t,e,i){try{this.matrix!==void 0&&(t==="definition"&&(this.matrix=this.readDefinition()),this.drawMatrix(this.matrix))}catch(r){this.displayError(r instanceof Error?r.message:String(r))}}parametersChanged(){this.matrix=this.readDefinition(),this.drawMatrix(this.matrix)}readDefinition(){let t=Mr(this);if(t.kind==="matrix")return t;throw DP(`Expected a matrix, got ${t.kind}`)}drawMatrix(t){this.clearContent(),this.clearErrors();let e={...tn(this,ym),...ze(this,ym)};this.contentParent().appendChild(LP(t,e))}};xa.observedAttributes=Ge(ym);function LP(n,t){let e=n;if(t.order!==void 0){let[s,o]=NP(t.order);e=n.reorder(s,o)}let i=ql.fromMatrix(e,t);if(t.ascii!==!0&&t.clipboard!==!0)return i.dom();let r=document.createElement("pre");return t.ascii===!0?r.innerText=i.ascii():t.clipboard===!0&&(r.innerText=i.clipboardText()),r}function NP(n){let t=n.split(",");if(t.length!==2)throw new Se(`Invalid order '${n}'. Expected two integers separated by a comma, for example 2,0`);let e=Number.parseInt(t[0].trim()),i=Number.parseInt(t[1].trim());if(!Number.isInteger(e))throw new Se(`Invalid row order in '${n}'. Expected an integer`);if(!Number.isInteger(i))throw new Se(`Invalid column order in '${n}'. Expected an integer`);return[e,i]}customElements.define("pacioli-matrix",xa);return V1(UP);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
