// Copyright 2026 Paul Griffioen
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and//or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
 
package pacioli.parser;

// java -jar jflex-full-1.8.2.jar lexer.flex

import java_cup.runtime.Symbol;
import java_cup.runtime.ComplexSymbolFactory;
import java_cup.runtime.ComplexSymbolFactory.Location;
import java.io.File;
import pacioli.compiler.PacioliException;
import pacioli.compiler.PacioliFile;

%%
%public
%class Lexer
%cup
%implements sym
%char
%line
%column

%{
    StringBuffer string = new StringBuffer();
    public Lexer(java.io.Reader in, ComplexSymbolFactory sf, PacioliFile file, String source){
	this(in);
	symbolFactory = sf;
        this.file = file;
        this.source = source;
    }
    PacioliFile file;
    String source;
    ComplexSymbolFactory symbolFactory;

  private Symbol symbol(String name, int sym) {
      //return symbolFactory.newSymbol(name, sym, new Location(yyline+1,yycolumn+1,(int)(long)(int)(long)yychar), new Location(yyline+1,yycolumn+yylength(),(int)(long)(int)(long)yychar+yylength()));
      return symbolFactory.newSymbol(name, sym, new Location(yyline, yycolumn, (int)(long)yychar), new Location(yyline, yycolumn+yylength(), (int)(long)yychar+yylength()));
  }

  private Symbol symbol(String name, int sym, Object val) {
      Location left = new Location(yyline, yycolumn, (int)(long)yychar);
      Location right= new Location(yyline, yycolumn+yylength(), (int)(long)yychar+yylength());
      return symbolFactory.newSymbol(name, sym, left, right,val);
  }
  
  // Seems wrong. The right line can be on a lower line in a string!
  private Symbol symbol(String name, int sym, Object val,int buflength) {
      Location left = new Location(yyline, yycolumn+yylength()-buflength, (int)(long)yychar+yylength()-buflength);
      Location right= new Location(yyline, yycolumn+yylength(), (int)(long)yychar+yylength());
      return symbolFactory.newSymbol(name, sym, left, right,val);
  }
  private void error(String message) {
    //pacioli.compiler.Location errorLocation = new pacioli.compiler.Location(file, source, (int)(long)(int)(long)yychar, (int)(long)(int)(long)yychar+yylength());
    pacioli.compiler.Location from = new pacioli.compiler.Location(file, yyline, yycolumn, (int)(long)(int)(long)yychar);
    pacioli.compiler.Location to = new pacioli.compiler.Location(file, yyline, yycolumn+yylength(), (int)(long)(int)(long)yychar+yylength());
    pacioli.compiler.Location errorLocation = from.join(to);
    throw new RuntimeException("Parse error", new PacioliException(errorLocation, message));
  }
%}

%eofval{
     return symbolFactory.newSymbol("EOF", EOF, new Location(yyline, yycolumn, (int)(long)(int)(long)yychar), new Location(yyline, yycolumn, (int)(long)(int)(long)yychar));
%eofval}

Identifier = [a-zA-Z$_] [a-zA-Z0-9$_]*
Natural = [0-9]+
Decimal = [0-9]*"."[0-9]+([eE][-+]?[0-9]+)?
Boolean = true | false
Newline = \r|\n|\r\n;
Whitespace = {Newline} | [ \t\f]
LineTerminator = \r|\n|\r\n
InputCharacter = [^\r\n]

/* comments */
Comment = {TraditionalComment} | {EndOfLineComment}

TraditionalComment   = "/*" [^*] ~"*/" | "/*" "*"+ "/"
// Comment can be the last line of the file, without line terminator.
EndOfLineComment     = "#" {InputCharacter}* {LineTerminator}?


%state STRINGSEQ

%%

<YYINITIAL>{

  /* keywords */
  "if"              { return symbol("if",IF); }
  "then"            { return symbol("then",THEN); }
  "else"            { return symbol("else",ELSE); }
  "else if"          { return symbol("else if",ELSEIF); }
  "begin"           { return symbol("begin",BEGIN); }
  "end"             { return symbol("end",END); }
  "while"           { return symbol("while",WHILE); }
  "for"             { return symbol("for",FOR); }
  "do"              { return symbol("do",DO); }
  "let"             { return symbol("let",LET); }
  "in"              { return symbol("in",IN); }
  "return"          { return symbol("return",RETURN); }
  "per"             { return symbol("per",PER); }
  "include"         { return symbol("include",INCLUDE); }
  "import"          { return symbol("import",IMPORT); }
  "define"          { return symbol("define",DEFINE); }
  "declare"         { return symbol("declare",DECLARE); }
  "declare_primitive"        { return symbol("declare_primitive",DECLARE_PRIMITIVE); }
  "defindex"        { return symbol("defindex",DEFINDEX); }
  "deftype"         { return symbol("deftype",DEFTYPE); }
  "defunit"         { return symbol("defunit",DEFUNIT); }
  "defmatrix"       { return symbol("defmatrix",DEFMATRIX); }
  "defalias"        { return symbol("defalias",DEFALIAS); }
  "defconv"         { return symbol("defconv",DEFCONV); }
  "defclass"        { return symbol("defclass",DEFCLASS); }
  "definstance"     { return symbol("definstance",DEFINSTANCE); }
  "defdata"         { return symbol("defdata",DEFDATA); }
  "defrecord"       { return symbol("defrecord",DEFRECORD); }
  "doc"             { return symbol("doc",DOC); }
  "export"          { return symbol("export", EXPORT); }
  "for_type"        { return symbol("for_type",FORTYPE); }
  "for_index"       { return symbol("for_index",FORINDEX); }
  "for_unit"        { return symbol("for_unit",FORUNIT); }
  "for_op"          { return symbol("for_op",FOROP); }
  "select"          { return symbol("select",SELECT); }
  "from"            { return symbol("from",QFROM); }
  "where"           { return symbol("where",WHERE); }
  "as"              { return symbol("as",AS); }
  "_lambda"         { return symbol("lambda", LAMBDA); }

  /* literals */
  {Natural}         { return symbol("Natural", NATURAL, yytext()); }
  {Decimal}         { return symbol("Decimal", DECIMAL, yytext()); }
  {Boolean}         { return symbol("Boolean", BOOLEAN, yytext()); }

  /* symbols */
  \"              { string.setLength(0); yybegin(STRINGSEQ); }
  ";"               { return symbol("semicolon",SEMICOLON); }
  "::"              { return symbol("dblcln",DBLCLN); }
  ":="              { return symbol(":=",ASSIGN); }
  ":"               { return symbol("colon",COLON); }
  ","               { return symbol("comma",COMMA); }
  "("               { return symbol("(",LPAR); }
  ")"               { return symbol(")",RPAR); }
  "{"               { return symbol("{",LBRC); }
  "}"               { return symbol("}",RBRC); }
  "["               { return symbol("{",LBRACK); }
  "]"               { return symbol("}",RBRACK); }
  "|"               { return symbol("|",PIPE); }
  "in list"         { return symbol("in list",FROM_LIST); }
  "in set"          { return symbol("in set",FROM_SET); }
  "in array"        { return symbol("in set",FROM_ARRAY); }
  "<-"              { return symbol("<-",FROM); }
  "∈"               { return symbol("<-",FROM); }
  "@"               { return symbol("@", AT); }

  "^T"              { return symbol("trans", TRANS); }
  "ᵀ"               { return symbol("trans", TRANS); }
  "^D"              { return symbol("diminv", DIMINV); }
  "ᴰ"               { return symbol("diminv", DIMINV); }
  "^R"              { return symbol("reci", RECI); }
  "ᴿ"               { return symbol("reci", RECI); }

  "="               { return symbol("eql", EQL, EQL); }
  "~="              { return symbol("appr_eql", APPR_EQL, APPR_EQL); }
  "≈"               { return symbol("appr_eql", APPR_EQL, APPR_EQL); }
  "!"               { return symbol("excl", EXCL); }
  "^^-"             { return symbol("hatneg", MEXPTNEG, MEXPTNEG); }
  "^^"              { return symbol("mexpt", MEXPT); }
  "^"               { return symbol("hat", HAT, HAT); }
  "-"               { return symbol("neg", NEG, NEG); }
  "->"              { return symbol("to", TO, TO); }

  "++"              { return symbol("append", APPEND); }
  "+"               { return symbol("plus", PLUS); }
  "*"               { return symbol("mult", MULT); }
  "'*'"             { return symbol("mmult", MMULT); }
  "⋅"               { return symbol("mmult", MMULT); }
  "/"               { return symbol("div", DIV); }
  "'/'"             { return symbol("mdiv", MDIV); }  
  "\\"              { return symbol("leftdiv", LEFTDIV); }
  "'\\'"            { return symbol("mleftdiv", MLEFTDIV); }
  "'.*'"            { return symbol("lscale", LSCALE); }
  "•"               { return symbol("lscale", LSCALE); }
  "'*.'"            { return symbol("rscale", RSCALE); }
  "'./'"            { return symbol("lscaledown", LSCALEDOWN); }
  "'/.'"            { return symbol("rscaledown",RSCALEDOWN); }
  "%"               { return symbol("mod", MOD); }
  "<="              { return symbol("leq", LEQ); }
  "≤"               { return symbol("leq", LEQ); }
  ">="              { return symbol("gtq", GTQ); }
  "≥"               { return symbol("gtq", GTQ); }
  "!="              { return symbol("neq", NEQ); }
  "<"               { return symbol("le", LE); }
  ">"               { return symbol("gt", GT); }
  "<=="             { return symbol("followsfrom", FOLLOWSFROM); }
  "←"               { return symbol("followsfrom", FOLLOWSFROM); }
  "==>"             { return symbol("implies", IMPLIES); }
  "→"               { return symbol("implies", IMPLIES); }
  "<=>"             { return symbol("equiv", EQUIV); }
  "↔"               { return symbol("equiv", EQUIV); }
  "and"             { return symbol("and", AND); }
  "∧"               { return symbol("and", AND); }
  "or"              { return symbol("or", OR); }
  "∨"               { return symbol("or", OR); }
  "‖"               { return symbol("norm", NORM); }
  [?][?][?]             { return symbol("questionmarks", QUESTIONMARKS); }

  /* names */
  {Identifier}      { return symbol("Identifier",IDENTIFIER, yytext()); }

  {Comment}         { /* ignore */ }

  {Whitespace}      { /* ignore */ }

}

<STRINGSEQ> {
  \"              { yybegin(YYINITIAL); 
                    return symbol("String", STRING, string.toString(), string.length()); }
  [^\"\\]+    { string.append(yytext()); }
  \\t             { string.append('\t'); }
  \\n             { string.append('\n'); }
  \\r             { string.append('\r'); }
  \\\"            { string.append('\"'); }
  \\\\              { string.append('\\'); }
}


/* error fallback */
[^]               { /* throw new Error("Illegal character <"+ yytext()+">");*/
		    error("Illegal character <"+ yytext()+">");
                  }
