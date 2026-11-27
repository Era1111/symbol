'use strict';
(function(g){
const U=c=>/^[A-Z]$/.test(c),L=c=>/^[a-z]$/.test(c),D=c=>/^[0-9]$/.test(c),A=c=>U(c)||L(c),N=c=>A(c)||D(c),W=c=>c===' ';
function build(mode,input){
 if(!/^[A-Za-z0-9 !?.,_\-]{1,60}$/.test(input))throw Error('Введите 1–60 символов: латинские буквы, цифры, обычный пробел и ! ? . , - _.');
 const states=[];let vars={},i=-1,word='';const push=(code,note,extra={})=>states.push({i,vars:{...vars},word,code,note,...extra});
 push('getline(cin, s);','Читаем строку целиком. Начальные и конечные пробелы сохраняются.');
 if(mode==='counts'){
  const keys=['upper','lower','digits','letters','alnum','spaces'];keys.forEach(k=>vars[k]=0);push('int upper =','Все шесть счётчиков равны нулю.');
  const tests=[U,L,D,A,N,W],fns=['isupper','islower','isdigit','isalpha','isalnum','isspace'];
  for(i=0;i<input.length;i++){push('for (unsigned char','Цикл выбирает символ '+(input[i]===' '?'пробел':input[i])+'.');keys.forEach((k,j)=>{const yes=tests[j](input[i]);if(yes)vars[k]++;push('if ('+fns[j]+'(c))',fns[j]+'('+JSON.stringify(input[i])+') '+(yes?'истинно. Увеличиваем '+k+' на 1.':'ложно. '+k+' не меняется.'));});}
  push('cout << upper','Строка закончилась. Выводим счётчики в порядке условия.',{result:keys.map(k=>vars[k]).join(' ')});
 }else if(mode==='sum'){
  vars.sum=0;push('int sum =','Начальная сумма равна 0.');for(i=0;i<input.length;i++){push('for (unsigned char','Берём следующий символ.');const yes=D(input[i]);if(yes)vars.sum+=Number(input[i]);push('if (isdigit(c))',yes?"Это цифра. '"+input[i]+"' - '0' = "+Number(input[i])+'. Прибавляем значение цифры.':'Это не цифра, сумма не меняется.');}push('cout << sum','Выводим сумму значений цифр.',{result:String(vars.sum)});
 }else if(mode==='words'){
  vars={letter:false,digit:false,ok:true,count:0};push('int count =','Слова пока не проверялись. Признаки: letter=false, digit=false, ok=true.');const s=input+' ';push("s += ' ';",'Добавляем пробел, который завершит последнее слово. Серый символ в конце добавлен программой.');
  for(i=0;i<s.length;i++){
   push('for (unsigned char','Берём '+(W(s[i])?'разделитель':s[i])+'.');
   if(W(s[i])){const yes=vars.ok&&vars.letter&&vars.digit;if(yes)vars.count++;push('if (ok && letter',word?('Слово «'+word+'»: '+(yes?'все три условия выполнены, count увеличивается.':'не все условия выполнены, пропускаем.')):'Пустое слово между пробелами не содержит букву и цифру.');vars.letter=false;push('letter = false;','Сбрасываем признак буквы.');vars.digit=false;push('digit = false;','Сбрасываем признак цифры.');vars.ok=true;word='';push('ok = true;','Готовы проверять следующее слово.');}
   else{word+=s[i];if(A(s[i]))vars.letter=true;push('if (isalpha(c))','Буква: '+(A(s[i])?'запоминаем letter=true.':'признак letter не меняется.'));if(D(s[i]))vars.digit=true;push('if (isdigit(c))','Цифра: '+(D(s[i])?'запоминаем digit=true.':'признак digit не меняется.'));if(!N(s[i]))vars.ok=false;push('if (!isalnum(c))',N(s[i])?'Разрешённый символ. Если ok уже false, он остаётся false.':'Обнаружен знак. Всё слово теперь не подходит: ok=false.');}
  }push('cout << count','Все слова проверены, включая последнее.',{result:String(vars.count),display:input+' '});
 }else if(mode==='first'){
  vars.answer=0;push('int answer =','0 означает отсутствие запрещённых символов.');for(i=0;i<input.length;i++){push('unsigned char c =','Индекс '+i+', позиция '+(i+1)+'.');if(!N(input[i])){vars.answer=i+1;push('answer = i + 1;','Первый запрещённый символ. answer='+vars.answer+'.');push('break;','Выходим из цикла: последующие символы не заменят первую находку.');break;}push('if (!isalnum(c))','Буква или цифра разрешена. Идём дальше.');}push('cout << answer','Выводим первую запрещённую позицию или 0.',{result:String(vars.answer)});
 }else if(mode==='run'){
  vars={current:0,best:0};push('int current =','Текущая и лучшая длина равны 0.');for(i=0;i<input.length;i++){if(A(input[i]))vars.current++;else vars.current=0;push(A(input[i])?'if (isalpha(c))':'else current =',A(input[i])?'Буква продолжает цепочку.':'Цепочка прервалась. current=0.');if(vars.current>vars.best)vars.best=vars.current;push('if (current > best)','Сравниваем текущую длину с лучшим результатом.');}push('cout << best','Выводим длину самой длинной цепочки.',{result:String(vars.best)});
 }else throw Error('Неизвестный режим');
 return states;
}
g.CityTrace={build,checks:{U,L,D,A,N,W}};
})(typeof window==='undefined'?globalThis:window);
