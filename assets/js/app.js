
let cl=console.log;

let str1= "JavaScript";
let r1=`characters in Javascript:${str1.length}`;
cl(r1);
let op1=document.getElementById('str1').innerHTML=r1;

let str2="OpenAI";
let r2=`fourth position character is:${str2[3]}`;
cl(r2);
let op2=document.getElementById('str2').innerHTML=r2;

let str3= "Hello world";
let r3=`Hello world contains string "hello":${str3.toLowerCase().startsWith('hello')}`;
cl(r3);
let op3=document.getElementById('str3').innerHTML=r3;

function uppercase(a){
	return a.toUpperCase();
}
let r4=`Uppercase of hello:${uppercase('hello')}`;
let op4=document.getElementById('str4').innerHTML=r4;

let str5=" Hello ";
let r5=`after removing after before spaces:${str5.trim()}`;
cl(r5);
let op5=document.getElementById('str5').innerHTML=r5;

// let str5="  hello world   ";
// let r5=`after removing strating ending whiteSpace:${str5.trim()}`;
// cl(r5);
// let op5=document.getElementById('str5').innerHTML=r5;

let str6="banana";
let r6=`in string "banana" a's index no is: ${str6.indexOf('a')}`;
cl(r6);
let op6=document.getElementById('str6').innerHTML=r6;

let str7= "JavaScript";
let r7=`"JavaScript" includes substring "Script"=>${str7.includes("Script")}`;
cl(r7);
let op7=document.getElementById('str7').innerHTML=r7;

let str8= "repeat" ;
let r8=`by repeating a string "repeat" 3 times in a row=${str8.repeat(3)}`;
cl(r8);
let op8=document.getElementById('str8').innerHTML=r8;

let str9="apple";
let r9=`in string "apple": ${str9[3]} is at 3rd position`;
cl(r9);
let op9=document.getElementById('str9').innerHTML=r9;

function lowercase(b){
	return b.toLowerCase();
}
let r10=`"BAT" to lowercase:${lowercase('BAT')}`;
cl(r10);
let op10=document.getElementById('str10').innerHTML=r10;

let str11="apple,banana,grape" ;
let r11=`after seperating by ",":${str11.split(' ')}`;
cl(r11);
let op11=document.getElementById('str11').innerHTML=r11;

let str12=" JAVASCRIPT ";
let r12=`${str12.trimEnd()}`;
cl(r12);
let changecase=`${lowercase("JavaScript")}`
cl(changecase);


let str13= "Mississippi";
let r13=`in strirng "Mississippi" the position of "ss" : ${str13.indexOf("ss")}`;
cl(r13);
let op13=document.getElementById('str13').innerHTML=r13;

let str14="Programming";
let r14=`in string "Programming" by extracting 3rd position upto 6:${str14.slice(3,6)}`;
cl(r14);
let op14=document.getElementById('str14').innerHTML=r14;

let str15="hello world" ;
let r15=`does "hello world" begins with "wor"?:${str15.startsWith('wor')}`;
cl(r15);
let op15=document.getElementById('str15').innerHTML=r15;

let str16= "ChatGPT";
let r16=`last letter in "ChatGPT"=>${str16.charAt(6)}`;
cl(r16);
let op16=document.getElementById('str16').innerHTML=r16;

let str17="Hello World"
let r17=`after replacing:${str17.replace( "World","JavaScript")}`;
cl(r17);
let op17=document.getElementById('str17').innerHTML=r17;

let str19= "javaScript is fun";
let r19=`numerical character code of the first letter in "javaScript is fun"=>${str19.charCodeAt("j")}`;
cl(r19);
let op19=document.getElementById('str19').innerHTML=r19;

let str20= "OpenAI";
let r20=`in string "OpenAI" after extracting 1 upto 3rd position=>${str20.slice(1,3)}`;
cl(r20);
let op20=document.getElementById('str20').innerHTML=r20;

let str21="Sun-Mon-Tue" ;
let r21=`after spliting ${str21.split(' ')}`;
cl(r21);
let position=(str21[2]);
cl(position);

let str22= "Hello from the other side";
let r22=`${str22.split(' ')}`;
let count=`the length of "Hello from the other side" after spliting by spaces:${r22.length}`;
cl(r22);
cl(count);
let op22=document.getElementById('str22').innerHTML=r22;
let op23=document.getElementById('str23').innerHTML=count;

let str24=" test string " ;
let r24=`${str24.trim()}`;
cl(r24);
let count2=`after triming space=${r24.length}`;
cl(count2);
let op24=document.getElementById('str24').innerHTML=r24;
let op25=document.getElementById('str25').innerHTML=count2;

let str26="banana";
let r26=`last position of the letter "a" in "banana" is =${str26.lastIndexOf("a")}`;
cl(r26);
let op26=document.getElementById('str26').innerHTML=r26;

let str27= "abc123";
let r27=`"abc123" does includes exact string "ABC"?=${str27.includes("ABC")}`;
cl(r27);
let op27=document.getElementById('str27').innerHTML=r27;

let str28= "abcdef";
let r28=`after extracting letters between position 2&4 in string "abcdef"=${str28.slice(2,4)}`;
cl(r28);
let op28=document.getElementById('str28').innerHTML=r28;

let str29="a b c";
let r29=`the string will be=${str29.replaceAll(' ','_')}`;
cl(r29);
let op29=document.getElementById('str29').innerHTML=r29;

let r30=`"AMAZING!" TO lowercase${lowercase("AMAZING!")}" `;
cl(r30);
let op30=document.getElementById('str30').innerHTML=r30;

let str31="foo|bar|baz" ;
let r31=`${str31.split('|')}`;
cl(r31);
let op31=document.getElementById('str31').innerHTML=r31;

let str32="hello";
let r32=`${str32.concat(" "+  "world")}`;
cl(r32);
let op32=document.getElementById('str32').innerHTML=r32;

let str33= "quick brown fox";
let r33=`${str33.replace("quick","slow")}`;
cl(r33);
let op33=document.getElementById('str33').innerHTML=r33;

let str34="supercalifragilisticexpialidocious";
let r34=`the length of string=${str34.length}`;
cl(r34);
let op34=document.getElementById('str34').innerHTML=r34;

let str35="abcde";
let r35=`the middle letter is in "abcde" is =>${str35.charAt(2)}`;
cl(r35);
let op35=document.getElementById('str35').innerHTML=r35;

let str36= "Mocha" ;
let r36=`Does "Mocha" end with "cha"=>${str36.endsWith('cha')}`;
cl(r36);
let op36=document.getElementById('str36').innerHTML=r36;

let str37= "2021-12-31";
let r37=`${str37.slice(8)}`;
cl(r37);
let op37=document.getElementById('str37').innerHTML=r37;

let str38="";
let r38=`length of an empty string is=${str38.length}`;
cl(r38);
let op38=document.getElementById('str38').innerHTML=r38;

let str39= " spaced ";
let r39=`after trim=${str39.trim()}`;
cl(r39);
let op39=document.getElementById('str39').innerHTML=r39;

let str40= "appleapple";
let r40=`letter at position 3 is=>${str40[3]}`;
cl(str40);
let op40=document.getElementById('str40').innerHTML=r40;

let str41= "hello123bye" ;
let r41=`${str41.replace("123","###")}`;
cl(r41);
let op41=document.getElementById('str41').innerHTML=r41;

let str42="😀face";
let r42=`code number for the emoji at the start of "😀face" is:${str42.charCodeAt('😀')}`;
cl(r42);
let op42=document.getElementById('str42').innerHTML=r42;

let str43=" \u00A0Hi\u00A0 ";
let r43=(str43.trim());
cl(r43);
let space=r43.length;
cl(space);
let op43=document.getElementById('str43').innerHTML=r43;

let str44= "The cat sat on the mat";
let r44=`${str44.replaceAll(/the/ig , "a")}`;
cl(r44);
let op44=document.getElementById('str44').innerHTML=r44;

let str45="foo bar baz";
let r45=`${str45.split(' ')}`;
cl(r45);
let op45=document.getElementById('str45').innerHTML=r45;

let str46="OpenAI";
let r46=`the last 3 letters of "OpenAI":${str46.slice(3,6)}`;
cl(r46);
let op46=document.getElementById('str46').innerHTML=r46;

let str47= "a-b-c-d";
let r47=`"a-b-c-d" separated by dashes and join them with underscores:${str47.replaceAll("-","_")}`;
cl(r47);
let op47=document.getElementById('str47').innerHTML=r47;

let str48= "12,345.67";
let r48=`${str48.replace(",","")}`;
cl(r48);
let op48=document.getElementById('str48').innerHTML=r48;

let str49="repeat";
let r49=`Repeat the word "repeat" zero times=${str49.repeat(0)}`;
cl(r49);
let op49=document.getElementById('str49').innerHTML=r49;

let str50="abc123"
let r50=`Replace all digits in "abc123" with stars=${str50.replace("123","***")}`;
cl(r50);
let op50=document.getElementById('str50').innerHTML=r50;

let str51= "foobarbaz" ;
let r51=`Replace every "ba" substring in "foobarbaz" with "**":${str51.replaceAll("ba","**")}`;
cl(r51);
let op51=document.getElementById('str51').innerHTML=r51;

let str52= "UPPER lower";
let r52=`Remove all uppercase letters from "UPPER lower" what will remains: ${str52.replace("UPPER","")}`;
cl(r52);
let op52=document.getElementById('str52').innerHTML=r52;

let str53= "wisdom";
let r53=`${str53.slice(3,6)}`;
cl(r53);
let op53=document.getElementById('str53').innerHTML=r53;



