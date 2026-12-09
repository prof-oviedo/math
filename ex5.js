// Modelos de evaluación de 5.º año (formato explicado en notes.js). Generado: números propios, inspirados en el tipo de ejercicio, no copiados.
window.EX5=String.raw`
% q1 | Modelo 1
@ Números reales
# Marcá a qué conjuntos numéricos pertenece cada número.
T @ℕ,ℤ,ℚ,I,ℝ | √64:ℕ,ℤ,ℚ,ℝ | −13/5:ℚ,ℝ | 2,75:ℚ,ℝ | √15:I,ℝ | −21:ℤ,ℚ,ℝ
= Recordá: una raíz no exacta es irracional; las fracciones y los decimales exactos o periódicos son racionales; los enteros negativos no son naturales.
? ¿Qué intervalo representa «todos los números reales mayores o iguales que −1 y menores que 8»?
+ \([-1;\ 8)\)
- \((-1;\ 8]\)
- \((-1;\ 8)\)
- \([-1;\ 8]\)
= "Mayor que" / "menor que": paréntesis. "Mayor o igual" / "menor o igual": corchete. El infinito siempre lleva paréntesis. {int:[-1;8)}
? ¿Qué intervalo representa «todos los números reales menores que −3»?
+ \((-\infty;\ -3)\)
- \((-\infty;\ -3]\)
- \((-3;\ +\infty)\)
- \([-3;\ +\infty)\)
= "Mayor que" / "menor que": paréntesis. "Mayor o igual" / "menor o igual": corchete. El infinito siempre lleva paréntesis. {int:(-inf;-3)}
? Aproximá \(\frac{13}{6}\) a los centésimos (0,01). ¿Cuál es el redondeo y cuál el truncamiento?
+ Redondeo: \(2{,}17\) · Truncamiento: \(2{,}16\)
- Redondeo: \(2{,}16\) · Truncamiento: \(2{,}17\)
- Redondeo: \(2{,}2\) · Truncamiento: \(2{,}1\)
- Redondeo: \(2{,}167\) · Truncamiento: \(2{,}166\)
= \(\frac{13}{6}\) = \(2{,}16666\)… Truncamiento: se corta sin mirar lo que sigue. Redondeo: se mira la cifra siguiente (si es 5 o más, se sube).
? Aproximá \(-2{,}7468\) a los milésimos (0,001). ¿Cuál es el redondeo y cuál el truncamiento?
+ Redondeo: \(-2{,}747\) · Truncamiento: \(-2{,}746\)
- Redondeo: \(-2{,}746\) · Truncamiento: \(-2{,}747\)
- Redondeo: \(-2{,}75\) · Truncamiento: \(-2{,}74\)
- Redondeo y truncamiento: \(-2{,}747\)
= Miramos la cuarta cifra decimal para redondear.
? Resolvé: \(\left[\frac{1}{\sqrt[3]{27}\cdot\sqrt{4}}\cdot 0{,}\overline{4}\right] \div \left[(0{,}\overline{8} - 0{,}\overline{2})\cdot \frac{5}{2}\right]\)
+ \(\frac{2}{45}\)
- \(\frac{45}{2}\)
- \(\frac{4}{45}\)
- \(\frac{1}{45}\)
= \(\sqrt[3]{27}\cdot\sqrt{4} = 3\cdot 2 = 6\). Periódicos: \(0{,}\overline{4} = \frac{4}{9}\), \(0{,}\overline{8} = \frac{8}{9}\), \(0{,}\overline{2} = \frac{2}{9}\). Se resuelve cada corchete y al final la división.
? Resolvé: \(\left\{\left[\left(\frac{1}{3}\right)^2\cdot\sqrt[4]{81} + \frac{1}{6}\right]\cdot 0{,}\overline{4}\right\} \div 0{,}\overline{5}\)
+ \(\frac{2}{5}\)
- \(\frac{26}{15}\)
- \(\frac{5}{2}\)
- \(\frac{4}{5}\)
= \(\left(\frac{1}{3}\right)^2 = \frac{1}{9}\), \(\sqrt[4]{81} = 3\). Corchete: \(\frac{1}{3} + \frac{1}{6} = \frac{1}{2}\). Después se multiplica por \(\frac{4}{9}\) y se divide por \(\frac{5}{9}\).
@ Números irracionales
? Resolvé y simplificá: \(\left(6 - \sqrt{3}\right)^2 + \left(\sqrt{12}\cdot\sqrt[3]{216}\right) \div \sqrt[6]{64} - \sqrt{3}\left(\sqrt{3} - 5\right)\)
+ \(36 - \sqrt{3}\)
- \(36 - 11\sqrt{3}\)
- \(30 - \sqrt{3}\)
- \(36 - \frac{19}{3}\sqrt{3}\)
= Bloque 1: \(\left(6 - \sqrt{3}\right)^2 = 39 - 12\sqrt{3}\). Bloque 2: \(\sqrt{12} = 2\sqrt{3}\), \(\sqrt[3]{216} = 6\), \(\sqrt[6]{64} = 2\), queda \(6\sqrt{3}\). Bloque 3: \(3 - 5\sqrt{3}\).
? Resolvé y racionalizá: \(\frac{\sqrt{75} - \sqrt{3} + \sqrt{48}\cdot\sqrt{3}}{\sqrt{7} + \sqrt{3}}\)
+ \(\sqrt{21} - 3 - 3\sqrt{3} + 3\sqrt{7}\)
- \(3 + \sqrt{21} + 3\sqrt{3} + 3\sqrt{7}\)
- \(\frac{2}{5}\sqrt{21} - \frac{6}{5} - \frac{6}{5}\sqrt{3} + \frac{6}{5}\sqrt{7}\)
- \(4\sqrt{21} - 12 - 12\sqrt{3} + 12\sqrt{7}\)
= Numerador: \(12 + 4\sqrt{3}\). Se multiplica arriba y abajo por el conjugado \(\sqrt{7} - \sqrt{3}\); abajo queda \(7 - 3 = 4\).
? Resolvé y simplificá: \(\left(5 + \sqrt{3}\right)^2 + \left(\sqrt{27}\cdot\sqrt[3]{64}\right) \div \sqrt[6]{64} - \frac{6\sqrt{3}}{\sqrt{8} - \sqrt{2}}\)
+ \(28 + 16\sqrt{3} - 3\sqrt{6}\)
- \(28 + 16\sqrt{3} + 3\sqrt{6}\)
- \(28 + 6\sqrt{3} - 3\sqrt{6}\)
- \(28 + \frac{23}{2}\sqrt{3} - 3\sqrt{6}\)
= \(\left(5 + \sqrt{3}\right)^2 = 28 + 10\sqrt{3}\). El cociente de raíces da \(6\sqrt{3}\). Abajo: \(\sqrt{8} - \sqrt{2} = \sqrt{2}\); al racionalizar, la última fracción da \(3\sqrt{6}\).
? Resolvé: \(3\sqrt{12} + 2\sqrt{75} - \sqrt{48}\)
+ \(12\sqrt{3}\)
- \(4\sqrt{3}\)
- \(14\sqrt{3}\)
- \(10\sqrt{3}\)
= Primero se simplifica cada radical: \(\sqrt{12} = 2\sqrt{3}\), \(\sqrt{75} = 5\sqrt{3}\), \(\sqrt{48} = 4\sqrt{3}\). Después se suman los coeficientes.
@ Números complejos
? Resolvé: \(\frac{i^{100} - (-4 - i)}{(-4 - i^{139}) - (-4 - i)}\)
+ \(\frac{1}{2} - \frac{5}{2}i\)
- \(\frac{1}{2} + \frac{5}{2}i\)
- \(-\frac{1}{2} + \frac{5}{2}i\)
- \(-\frac{5}{2} + \frac{1}{2}i\)
= \(i^{100} = 1\) y \(i^{139} = -i\). Numerador: \(5 + i\). Denominador: \(2i\). Se multiplica por el conjugado del denominador.
? Resolvé: \(\frac{6 - 2i^{43}}{(-2 + i^{68})(-1 - i^{47})}\)
+ \(2 + 4i\)
- \(2 - 4i\)
- \(-2 - 4i\)
- \(4 + 2i\)
= \(i^{43} = -i\), \(i^{68} = 1\), \(i^{47} = -i\). Numerador: \(6 + 2i\). Denominador: \((-1)(-1 + i) = 1 - i\). Se multiplica por el conjugado del denominador.
? Resolvé: \(\frac{i^{146}\cdot(i^{130} - 5i^{197})}{(1 - i)(i^{134} - i)}\)
+ \(-\frac{1}{2} - \frac{5}{2}i\)
- \(-\frac{1}{2} + \frac{5}{2}i\)
- \(\frac{1}{2} + \frac{5}{2}i\)
- \(-\frac{5}{2} - \frac{1}{2}i\)
= Potencias: \(i^{146} = -1\), \(i^{130} = -1\), \(i^{197} = i\), \(i^{134} = -1\). Numerador: \(1 + 5i\). Denominador: \(-2\). Se multiplica por el conjugado del denominador.
? ¿Cuánto da \(i^{57} + i^{102}\)?
+ \(-1 + i\)
- \(1 + i\)
- \(1 - i\)
- \(-1 - i\)
= 57 ÷ 4 da resto 1: \(i^{57} = i\). 102 ÷ 4 da resto 2: \(i^{102} = -1\).
@ Función polinómica
? En el intervalo \((-3;\ 2)\), ¿qué podés asegurar de \(f(x) = x^{3} - 31x - 30\) usando el Teorema de Bolzano?
+ \(f(-3) = 36\) y \(f(2) = -84\): distinto signo, **garantiza** que hay raíz
- \(f(-3) = 36\) y \(f(2) = -84\): mismo signo, **no garantiza** que haya raíz
- \(f(-3) = -36\) y \(f(2) = -84\): mismo signo, **no garantiza** que haya raíz
- \(f(-3) = 36\) y \(f(2) = -84\): asegura que hay **exactamente una** raíz
= Se reemplaza cada extremo en la función y se comparan los signos. Si son distintos, hay al menos una raíz en el intervalo; si son iguales, el teorema no asegura nada.
? En el intervalo \((-3;\ 2)\), ¿qué podés asegurar de \(f(x) = x^{2} + 6x + 10\) usando el Teorema de Bolzano?
+ \(f(-3) = 1\) y \(f(2) = 26\): mismo signo, **no garantiza** que haya raíz
- \(f(-3) = 1\) y \(f(2) = 26\): distinto signo, **garantiza** que hay raíz
- \(f(-3) = -1\) y \(f(2) = 26\): distinto signo, **garantiza** que hay raíz
- \(f(-3) = 1\) y \(f(2) = 26\): asegura que **no hay** raíz
= Se reemplaza cada extremo en la función y se comparan los signos. Si son distintos, hay al menos una raíz en el intervalo; si son iguales, el teorema no asegura nada.
? En el intervalo \((-3;\ 2)\), ¿qué podés asegurar de \(f(x) = x^{3} - 3x^{2} - 10x + 30\) usando el Teorema de Bolzano?
+ \(f(-3) = 6\) y \(f(2) = 6\): mismo signo, **no garantiza** que haya raíz
- \(f(-3) = 6\) y \(f(2) = 6\): distinto signo, **garantiza** que hay raíz
- \(f(-3) = -6\) y \(f(2) = 6\): distinto signo, **garantiza** que hay raíz
- \(f(-3) = 6\) y \(f(2) = 6\): asegura que **no hay** raíz
= Se reemplaza cada extremo en la función y se comparan los signos. Si son distintos, hay al menos una raíz en el intervalo; si son iguales, el teorema no asegura nada.
? Factorizá en forma completa con la Regla de Ruffini: \(f(x) = x^{4} + 4x^{3} - 3x^{2} - 14x - 8\)
+ \(f(x) = (x + 4)(x + 1)^{2}(x - 2)\)
- \(f(x) = (x - 4)(x - 1)^{2}(x + 2)\)
- \(f(x) = (x + 4)^{2}(x + 1)(x - 2)^{2}\)
- \(f(x) = (x + 4)(x + 1)^{2}(x + 2)\)
= Se prueba con divisores del término independiente hasta que el resto da 0, y se repite con el cociente. El último cociente de grado 2 se factoriza con la resolvente.
? Para \(f(x) = (x + 4)(x + 1)^{2}(x - 2)\), ¿cuáles son los conjuntos de positividad y de negatividad?
+ \(C^+ = (-\infty;\ -4) \cup (2;\ +\infty) \qquad C^- = (-4;\ -1) \cup (-1;\ 2)\)
- \(C^+ = (-4;\ -1) \cup (-1;\ 2) \qquad C^- = (-\infty;\ -4) \cup (2;\ +\infty)\)
- \(C^+ = (-\infty;\ -4) \cup (-4;\ -1) \qquad C^- = (-1;\ 2) \cup (2;\ +\infty)\)
- \(C^+ = (-1;\ 2) \cup (2;\ +\infty) \qquad C^- = (-\infty;\ -4) \cup (-4;\ -1)\)
= Se elige un valor de prueba en cada intervalo y se reemplaza en la función factorizada: \((-\infty;\ -4)\): +, \((-4;\ -1)\): −, \((-1;\ 2)\): −, \((2;\ +\infty)\): +. Ojo: en la raíz doble la función **rebota** y no cambia de signo.
? ¿Cuál es la ordenada al origen de \(f(x) = (x + 4)(x + 1)^{2}(x - 2)\)?
+ \((0;\ -8)\)
- \((0;\ 8)\)
- \((-8;\ 0)\)
- \((0;\ -4)\)
= \(f(0) = -8\): se reemplaza \(x = 0\) en la fórmula.
? ¿Cuál es el gráfico de \(f(x) = (x + 4)(x + 1)^{2}(x - 2)\)?
+ {poly:1;-4:1,-1:2,2:1}
- {poly:-1;-4:1,-1:2,2:1}
- {poly:1;-4:1,-1:1,2:2}
- {poly:1;-4:2,-1:1,2:1}
= Grado 4 con coeficiente positivo: las dos puntas hacia arriba. La raíz doble **rebota** y las simples **cortan**. Ordenada al origen \((0;\ -8)\).
@ Teorema de Thales
? Las rectas \(ad\), \(be\) y \(cf\) son paralelas. \(df = 14\) · \(de = 10\) · \(ab = x + 4\) · \(bc = x - 5\). ¿Cuánto valen \(x\), \(ab\) y \(bc\)? {fig:th1}
+ \(x = 11\quad ab = 15\quad bc = 6\)
- \(x = 12\quad ab = 16\quad bc = 7\)
- \(x = 6\quad ab = 10\quad bc = 1\)
- \(x = 11\quad ab = 6\quad bc = 15\)
= \(ef = 14 - 10 = 4\). \(\frac{x + 4}{x - 5} = \frac{10}{4}\), entonces \(4(x + 4) = 10(x - 5)\).
? Las rectas \(A\) y \(B\) son paralelas y las transversales se cruzan en \(c\). \(cd = 4\) · \(ce = 6\) · \(ac = x + 2\) · \(bc = 2x - 3\). ¿Cuánto valen \(x\), \(ac\) y \(bc\)? {fig:th2}
+ \(x = 12\quad ac = 14\quad bc = 21\)
- \(x = 13\quad ac = 15\quad bc = 23\)
- \(x = 12\quad ac = 21\quad bc = 14\)
- \(x = 11\quad ac = 13\quad bc = 19\)
= \(\frac{ac}{cd} = \frac{bc}{ce}\): \(\frac{x + 2}{4} = \frac{2x - 3}{6}\), entonces \(6(x + 2) = 4(2x - 3)\).
? En el triángulo \(abc\), la recta \(mn\) es paralela a \(ab\). \(ac = 5\) · \(bc = 8\) · \(ma = x + 2\) · \(nb = 2x - 4\). ¿Cuánto valen \(x\), \(ma\) y \(nb\)? {fig:th3}
+ \(x = 18\quad ma = 20\quad nb = 32\)
- \(x = 19\quad ma = 21\quad nb = 34\)
- \(x = 18\quad ma = 32\quad nb = 20\)
- \(x = 17\quad ma = 19\quad nb = 30\)
= \(\frac{ma}{ac} = \frac{nb}{bc}\): \(\frac{x + 2}{5} = \frac{2x - 4}{8}\), entonces \(8(x + 2) = 5(2x - 4)\).
@ Semejanza de triángulos
? Completá: Dos triángulos son semejantes si tienen sus tres lados respectivamente ______. Este criterio se llama ______.
+ proporcionales · LLL
- congruentes · LLL
- proporcionales · LAL
- congruentes · AA
= Repasá los criterios en la pestaña Aprendé y practicá.
? Completá: Si \(abc \sim def\) y \(\hat{a} = \hat{d}\), entonces el lado \(bc\) se corresponde con el lado ______.
+ \(ef\)
- \(de\)
- \(df\)
- \(ab\)
= Repasá los criterios en la pestaña Aprendé y practicá.
? ¿Son semejantes? \(abc\): \(\hat{a} = 48^\circ\), \(\hat{b} = 71^\circ\) · \(def\): \(\hat{d} = 61^\circ\), \(\hat{f} = 71^\circ\)
+ Sí, por criterio AA
- Sí, por criterio LAL
- No, porque los ángulos dados son distintos
- No se puede saber sin conocer los lados
= Terceros ángulos: \(\hat{c} = 61^\circ\) y \(\hat{e} = 48^\circ\). Los dos triángulos tienen 48°, 71° y 61°.
? ¿Son semejantes? \(abc\): \(ab = 5\), \(bc = 7\), \(ca = 9\) · \(def\): \(de = 15\), \(ef = 21\), \(fd = 27\)
+ Sí, por criterio LLL, razón \(\frac{1}{3}\)
- Sí, por criterio LLL, razón \(3\)
- Sí, por criterio LAL, razón \(\frac{1}{3}\)
- No son semejantes
= Razones: \(\frac{5}{15} = \frac{1}{3}\), \(\frac{7}{21} = \frac{1}{3}\), \(\frac{9}{27} = \frac{1}{3}\). Las tres son iguales.
? ¿Son semejantes? \(abc\): \(ab = 4\), \(bc = 9\), \(\hat{b} = 52^\circ\) · \(def\): \(de = 10\), \(ef = 22{,}5\), \(\hat{e} = 52^\circ\)
+ Sí, por criterio LAL, razón \(\frac{2}{5}\)
- Sí, por criterio LLL, razón \(\frac{2}{5}\)
- Sí, por criterio LAL, razón \(\frac{5}{2}\)
- No se puede saber: falta el tercer lado
= Razones de los lados que forman el ángulo comprendido: \(\frac{4}{10} = \frac{2}{5}\) y \(\frac{9}{22{,}5} = \frac{2}{5}\). Son iguales y el ángulo comprendido es el mismo.
? ¿Son semejantes? \(abc\): \(ab = 6\), \(bc = 8\), \(ca = 11\) · \(def\): \(de = 9\), \(ef = 12\), \(fd = 15\)
+ No son semejantes
- Sí, por criterio LLL, razón \(\frac{2}{3}\)
- Sí, por criterio LAL, razón \(\frac{2}{3}\)
- Sí, por criterio AA
= Razones: \(\frac{6}{9} = \frac{2}{3}\), \(\frac{8}{12} = \frac{2}{3}\), \(\frac{11}{15}\). No son todas iguales.
% q2 | Modelo 2
@ Números reales
# Marcá a qué conjuntos numéricos pertenece cada número.
T @ℕ,ℤ,ℚ,I,ℝ | √121:ℕ,ℤ,ℚ,ℝ | −9/4:ℚ,ℝ | 0,6̅:ℚ,ℝ | √3:I,ℝ | −30:ℤ,ℚ,ℝ
= Recordá: una raíz no exacta es irracional; las fracciones y los decimales exactos o periódicos son racionales; los enteros negativos no son naturales.
? ¿Qué intervalo representa «todos los números reales mayores que −5 y menores o iguales que 2»?
+ \((-5;\ 2]\)
- \([-5;\ 2)\)
- \((-5;\ 2)\)
- \([-5;\ 2]\)
= "Mayor que" / "menor que": paréntesis. "Mayor o igual" / "menor o igual": corchete. El infinito siempre lleva paréntesis. {int:(-5;2]}
? ¿Qué intervalo representa «todos los números reales mayores o iguales que 4»?
+ \([4;\ +\infty)\)
- \((4;\ +\infty)\)
- \((-\infty;\ 4]\)
- \((-\infty;\ 4)\)
= "Mayor que" / "menor que": paréntesis. "Mayor o igual" / "menor o igual": corchete. El infinito siempre lleva paréntesis. {int:[4;+inf)}
? Aproximá \(\frac{17}{7}\) a los centésimos (0,01). ¿Cuál es el redondeo y cuál el truncamiento?
+ Redondeo: \(2{,}43\) · Truncamiento: \(2{,}42\)
- Redondeo: \(2{,}42\) · Truncamiento: \(2{,}43\)
- Redondeo: \(2{,}4\) · Truncamiento: \(2{,}4\)
- Redondeo: \(2{,}429\) · Truncamiento: \(2{,}428\)
= \(\frac{17}{7}\) = \(2{,}42857\)… Truncamiento: se corta sin mirar lo que sigue. Redondeo: se mira la cifra siguiente (si es 5 o más, se sube).
? Aproximá \(\sqrt{13}\) a los milésimos (0,001). ¿Cuál es el redondeo y cuál el truncamiento?
+ Redondeo: \(3{,}606\) · Truncamiento: \(3{,}605\)
- Redondeo: \(3{,}605\) · Truncamiento: \(3{,}606\)
- Redondeo: \(3{,}61\) · Truncamiento: \(3{,}60\)
- Redondeo y truncamiento: \(3{,}606\)
= Miramos la cuarta cifra decimal para redondear. (\(\sqrt{13} = 3{,}605551\)…)
? Resolvé: \(\left[\frac{1}{\sqrt[3]{8}\cdot\sqrt{25}}\cdot 0{,}\overline{5}\right] \div \left[(0{,}\overline{9} - 0{,}\overline{7})\cdot \frac{3}{4}\right]\)
+ \(\frac{1}{3}\)
- \(3\)
- \(\frac{2}{3}\)
- \(\frac{1}{6}\)
= \(\sqrt[3]{8}\cdot\sqrt{25} = 2\cdot 5 = 10\). Periódicos: \(0{,}\overline{5} = \frac{5}{9}\), \(0{,}\overline{9} = \frac{9}{9}\), \(0{,}\overline{7} = \frac{7}{9}\). Se resuelve cada corchete y al final la división.
? Resolvé: \(\left\{\left[\left(\frac{1}{2}\right)^2\cdot\sqrt[4]{16} + \frac{1}{4}\right]\cdot 0{,}\overline{2}\right\} \div 0{,}\overline{3}\)
+ \(\frac{1}{2}\)
- \(\frac{3}{2}\)
- \(2\)
- \(1\)
= \(\left(\frac{1}{2}\right)^2 = \frac{1}{4}\), \(\sqrt[4]{16} = 2\). Corchete: \(\frac{1}{2} + \frac{1}{4} = \frac{3}{4}\). Después se multiplica por \(\frac{2}{9}\) y se divide por \(\frac{3}{9}\).
@ Números irracionales
? Resolvé y simplificá: \(\left(4 - \sqrt{5}\right)^2 + \left(\sqrt{45}\cdot\sqrt[3]{512}\right) \div \sqrt[6]{4096} - \sqrt{5}\left(\sqrt{5} - 7\right)\)
+ \(16 + 5\sqrt{5}\)
- \(16 - 9\sqrt{5}\)
- \(6 + 5\sqrt{5}\)
- \(16 + \frac{1}{2}\sqrt{5}\)
= Bloque 1: \(\left(4 - \sqrt{5}\right)^2 = 21 - 8\sqrt{5}\). Bloque 2: \(\sqrt{45} = 3\sqrt{5}\), \(\sqrt[3]{512} = 8\), \(\sqrt[6]{4096} = 4\), queda \(6\sqrt{5}\). Bloque 3: \(5 - 7\sqrt{5}\).
? Resolvé y racionalizá: \(\frac{\sqrt{50} - \sqrt{2} + \sqrt{8}\cdot\sqrt{2}}{\sqrt{6} + \sqrt{2}}\)
+ \(2\sqrt{3} - 2 - \sqrt{2} + \sqrt{6}\)
- \(2 + \sqrt{2} + 2\sqrt{3} + \sqrt{6}\)
- \(\sqrt{3} - 1 - \frac{1}{2}\sqrt{2} + \frac{1}{2}\sqrt{6}\)
- \(8\sqrt{3} - 8 - 4\sqrt{2} + 4\sqrt{6}\)
= Numerador: \(4 + 4\sqrt{2}\). Se multiplica arriba y abajo por el conjugado \(\sqrt{6} - \sqrt{2}\); abajo queda \(6 - 2 = 4\).
? Resolvé y simplificá: \(\left(2 + \sqrt{7}\right)^2 + \left(\sqrt{28}\cdot\sqrt[3]{729}\right) \div \sqrt[6]{729} - \frac{10\sqrt{7}}{\sqrt{45} - \sqrt{5}}\)
+ \(11 - \sqrt{35} + 10\sqrt{7}\)
- \(11 + \sqrt{35} + 10\sqrt{7}\)
- \(11 - \sqrt{35} + 6\sqrt{7}\)
- \(11 - \sqrt{35} + \frac{14}{3}\sqrt{7}\)
= \(\left(2 + \sqrt{7}\right)^2 = 11 + 4\sqrt{7}\). El cociente de raíces da \(6\sqrt{7}\). Abajo: \(\sqrt{45} - \sqrt{5} = 2\sqrt{5}\); al racionalizar, la última fracción da \(\sqrt{35}\).
? Resolvé: \(2\sqrt{18} + 3\sqrt{50} - \sqrt{8}\)
+ \(19\sqrt{2}\)
- \(4\sqrt{2}\)
- \(21\sqrt{2}\)
- \(17\sqrt{2}\)
= Primero se simplifica cada radical: \(\sqrt{18} = 3\sqrt{2}\), \(\sqrt{50} = 5\sqrt{2}\), \(\sqrt{8} = 2\sqrt{2}\). Después se suman los coeficientes.
@ Números complejos
? Resolvé: \(\frac{i^{75} - (4 + i)}{(5 - i^{180}) - (4 + i)}\)
+ \(2 - 4i\)
- \(2 + 4i\)
- \(-2 + 4i\)
- \(-4 + 2i\)
= \(i^{75} = -i\) y \(i^{180} = 1\). Numerador: \(-4 - 2i\). Denominador: \(-i\). Se multiplica por el conjugado del denominador.
? Resolvé: \(\frac{-1 - 2i^{63}}{(1 + i^{69})(2 - i^{64})}\)
+ \(\frac{1}{2} + \frac{3}{2}i\)
- \(\frac{1}{2} - \frac{3}{2}i\)
- \(-\frac{1}{2} - \frac{3}{2}i\)
- \(\frac{3}{2} + \frac{1}{2}i\)
= \(i^{63} = -i\), \(i^{69} = i\), \(i^{64} = 1\). Numerador: \(-1 + 2i\). Denominador: \((1 + i)(1) = 1 + i\). Se multiplica por el conjugado del denominador.
? Resolvé: \(\frac{i^{91}\cdot(i^{193} - 3i^{82})}{(-1 + i)(i^{152} - i)}\)
+ \(-\frac{3}{2} - \frac{1}{2}i\)
- \(-\frac{3}{2} + \frac{1}{2}i\)
- \(\frac{3}{2} + \frac{1}{2}i\)
- \(-\frac{1}{2} - \frac{3}{2}i\)
= Potencias: \(i^{91} = -i\), \(i^{193} = i\), \(i^{82} = -1\), \(i^{152} = 1\). Numerador: \(1 - 3i\). Denominador: \(2i\). Se multiplica por el conjugado del denominador.
? ¿Cuánto da \(i^{83} + i^{120}\)?
+ \(1 - i\)
- \(1 + i\)
- \(-1 + i\)
- \(-1 - i\)
= 83 ÷ 4 da resto 3: \(i^{83} = -i\). 120 ÷ 4 da resto 0: \(i^{120} = 1\).
@ Función polinómica
? En el intervalo \((-1;\ 4)\), ¿qué podés asegurar de \(f(x) = x^{3} - 3x^{2} - 13x + 15\) usando el Teorema de Bolzano?
+ \(f(-1) = 24\) y \(f(4) = -21\): distinto signo, **garantiza** que hay raíz
- \(f(-1) = 24\) y \(f(4) = -21\): mismo signo, **no garantiza** que haya raíz
- \(f(-1) = -24\) y \(f(4) = -21\): mismo signo, **no garantiza** que haya raíz
- \(f(-1) = 24\) y \(f(4) = -21\): asegura que hay **exactamente una** raíz
= Se reemplaza cada extremo en la función y se comparan los signos. Si son distintos, hay al menos una raíz en el intervalo; si son iguales, el teorema no asegura nada.
? En el intervalo \((-1;\ 4)\), ¿qué podés asegurar de \(f(x) = x^{2} - 4x + 20\) usando el Teorema de Bolzano?
+ \(f(-1) = 25\) y \(f(4) = 20\): mismo signo, **no garantiza** que haya raíz
- \(f(-1) = 25\) y \(f(4) = 20\): distinto signo, **garantiza** que hay raíz
- \(f(-1) = -25\) y \(f(4) = 20\): distinto signo, **garantiza** que hay raíz
- \(f(-1) = 25\) y \(f(4) = 20\): asegura que **no hay** raíz
= Se reemplaza cada extremo en la función y se comparan los signos. Si son distintos, hay al menos una raíz en el intervalo; si son iguales, el teorema no asegura nada.
? En el intervalo \((-1;\ 4)\), ¿qué podés asegurar de \(f(x) = x^{3} + x^{2} - 17x + 15\) usando el Teorema de Bolzano?
+ \(f(-1) = 32\) y \(f(4) = 27\): mismo signo, **no garantiza** que haya raíz
- \(f(-1) = 32\) y \(f(4) = 27\): distinto signo, **garantiza** que hay raíz
- \(f(-1) = -32\) y \(f(4) = 27\): distinto signo, **garantiza** que hay raíz
- \(f(-1) = 32\) y \(f(4) = 27\): asegura que **no hay** raíz
= Se reemplaza cada extremo en la función y se comparan los signos. Si son distintos, hay al menos una raíz en el intervalo; si son iguales, el teorema no asegura nada.
? Factorizá en forma completa con la Regla de Ruffini: \(f(x) = x^{4} + x^{3} - 17x^{2} - 21x + 36\)
+ \(f(x) = (x + 3)^{2}(x - 1)(x - 4)\)
- \(f(x) = (x - 3)^{2}(x + 1)(x + 4)\)
- \(f(x) = (x + 3)(x - 1)^{2}(x - 4)^{2}\)
- \(f(x) = (x + 3)^{2}(x - 1)(x + 4)\)
= Se prueba con divisores del término independiente hasta que el resto da 0, y se repite con el cociente. El último cociente de grado 2 se factoriza con la resolvente.
? Para \(f(x) = (x + 3)^{2}(x - 1)(x - 4)\), ¿cuáles son los conjuntos de positividad y de negatividad?
+ \(C^+ = (-\infty;\ -3) \cup (-3;\ 1) \cup (4;\ +\infty) \qquad C^- = (1;\ 4)\)
- \(C^+ = (1;\ 4) \qquad C^- = (-\infty;\ -3) \cup (-3;\ 1) \cup (4;\ +\infty)\)
- \(C^+ = (-\infty;\ -3) \qquad C^- = (-3;\ 1) \cup (1;\ 4) \cup (4;\ +\infty)\)
- \(C^+ = (-3;\ 1) \cup (1;\ 4) \cup (4;\ +\infty) \qquad C^- = (-\infty;\ -3)\)
= Se elige un valor de prueba en cada intervalo y se reemplaza en la función factorizada: \((-\infty;\ -3)\): +, \((-3;\ 1)\): +, \((1;\ 4)\): −, \((4;\ +\infty)\): +. Ojo: en la raíz doble la función **rebota** y no cambia de signo.
? ¿Cuál es la ordenada al origen de \(f(x) = (x + 3)^{2}(x - 1)(x - 4)\)?
+ \((0;\ 36)\)
- \((0;\ -36)\)
- \((36;\ 0)\)
- \((0;\ 18)\)
= \(f(0) = 36\): se reemplaza \(x = 0\) en la fórmula.
? ¿Cuál es el gráfico de \(f(x) = (x + 3)^{2}(x - 1)(x - 4)\)?
+ {poly:1;-3:2,1:1,4:1}
- {poly:-1;-3:2,1:1,4:1}
- {poly:1;-3:1,1:2,4:1}
- {poly:1;-3:1,1:1,4:2}
= Grado 4 con coeficiente positivo: las dos puntas hacia arriba. La raíz doble **rebota** y las simples **cortan**. Ordenada al origen \((0;\ 36)\).
@ Teorema de Thales
? Las rectas \(ad\), \(be\) y \(cf\) son paralelas. \(df = 15\) · \(de = 10\) · \(ab = x + 2\) · \(bc = x - 3\). ¿Cuánto valen \(x\), \(ab\) y \(bc\)? {fig:th1}
+ \(x = 8\quad ab = 10\quad bc = 5\)
- \(x = 9\quad ab = 11\quad bc = 6\)
- \(x = 5\quad ab = 7\quad bc = 2\)
- \(x = 8\quad ab = 5\quad bc = 10\)
= \(ef = 15 - 10 = 5\). \(\frac{x + 2}{x - 3} = \frac{10}{5}\), entonces \(5(x + 2) = 10(x - 3)\).
? Las rectas \(A\) y \(B\) son paralelas y las transversales se cruzan en \(c\). \(cd = 5\) · \(ce = 7\) · \(ac = x + 1\) · \(bc = 2x - 1\). ¿Cuánto valen \(x\), \(ac\) y \(bc\)? {fig:th2}
+ \(x = 4\quad ac = 5\quad bc = 7\)
- \(x = 5\quad ac = 6\quad bc = 9\)
- \(x = 4\quad ac = 7\quad bc = 5\)
- \(x = 3\quad ac = 4\quad bc = 5\)
= \(\frac{ac}{cd} = \frac{bc}{ce}\): \(\frac{x + 1}{5} = \frac{2x - 1}{7}\), entonces \(7(x + 1) = 5(2x - 1)\).
? En el triángulo \(abc\), la recta \(mn\) es paralela a \(ab\). \(ac = 4\) · \(bc = 7\) · \(ma = x + 2\) · \(nb = 2x - 1\). ¿Cuánto valen \(x\), \(ma\) y \(nb\)? {fig:th3}
+ \(x = 18\quad ma = 20\quad nb = 35\)
- \(x = 19\quad ma = 21\quad nb = 37\)
- \(x = 18\quad ma = 35\quad nb = 20\)
- \(x = 17\quad ma = 19\quad nb = 33\)
= \(\frac{ma}{ac} = \frac{nb}{bc}\): \(\frac{x + 2}{4} = \frac{2x - 1}{7}\), entonces \(7(x + 2) = 4(2x - 1)\).
@ Semejanza de triángulos
? Completá: Dos triángulos son semejantes si tienen dos ángulos respectivamente ______. Este criterio se llama ______.
+ congruentes · AA
- proporcionales · AA
- congruentes · LAL
- proporcionales · LLL
= Repasá los criterios en la pestaña Aprendé y practicá.
? Completá: El número que se obtiene al dividir las medidas de los lados correspondientes se llama ______.
+ razón de semejanza
- criterio de semejanza
- ángulo comprendido
- lado correspondiente
= Repasá los criterios en la pestaña Aprendé y practicá.
? ¿Son semejantes? \(abc\): \(ab = 6\), \(bc = 10\), \(ca = 12\) · \(def\): \(de = 9\), \(ef = 15\), \(fd = 18\)
+ Sí, por criterio LLL, razón \(\frac{2}{3}\)
- Sí, por criterio LLL, razón \(\frac{3}{2}\)
- Sí, por criterio LAL, razón \(\frac{2}{3}\)
- No son semejantes
= Razones: \(\frac{6}{9} = \frac{2}{3}\), \(\frac{10}{15} = \frac{2}{3}\), \(\frac{12}{18} = \frac{2}{3}\). Las tres son iguales.
? ¿Son semejantes? \(abc\): \(ab = 4\), \(bc = 6\), \(ca = 9\) · \(def\): \(de = 8\), \(ef = 12\), \(fd = 16\)
+ No son semejantes
- Sí, por criterio LLL, razón \(\frac{1}{2}\)
- Sí, por criterio LAL, razón \(\frac{1}{2}\)
- Sí, por criterio AA
= Razones: \(\frac{4}{8} = \frac{1}{2}\), \(\frac{6}{12} = \frac{1}{2}\), \(\frac{9}{16}\). No son todas iguales.
? ¿Son semejantes? \(abc\): \(\hat{a} = 55^\circ\), \(\hat{b} = 30^\circ\) · \(def\): \(\hat{d} = 95^\circ\), \(\hat{f} = 30^\circ\)
+ Sí, por criterio AA
- Sí, por criterio LAL
- No, porque los ángulos dados son distintos
- No se puede saber sin conocer los lados
= Terceros ángulos: \(\hat{c} = 95^\circ\) y \(\hat{e} = 55^\circ\). Los dos triángulos tienen 55°, 30° y 95°.
? ¿Son semejantes? \(abc\): \(ab = 10\), \(bc = 14\), \(\hat{b} = 36^\circ\) · \(def\): \(de = 15\), \(ef = 21\), \(\hat{e} = 36^\circ\)
+ Sí, por criterio LAL, razón \(\frac{2}{3}\)
- Sí, por criterio LLL, razón \(\frac{2}{3}\)
- Sí, por criterio LAL, razón \(\frac{3}{2}\)
- No se puede saber: falta el tercer lado
= Razones de los lados que forman el ángulo comprendido: \(\frac{10}{15} = \frac{2}{3}\) y \(\frac{14}{21} = \frac{2}{3}\). Son iguales y el ángulo comprendido es el mismo.
% q3 | Modelo 3
@ Números reales
# Marcá a qué conjuntos numéricos pertenece cada número.
T @ℕ,ℤ,ℚ,I,ℝ | √36:ℕ,ℤ,ℚ,ℝ | −5/3:ℚ,ℝ | 4,08:ℚ,ℝ | √20:I,ℝ | −1:ℤ,ℚ,ℝ
= Recordá: una raíz no exacta es irracional; las fracciones y los decimales exactos o periódicos son racionales; los enteros negativos no son naturales.
? ¿Qué intervalo representa «todos los números reales mayores o iguales que −6 y menores o iguales que 0»?
+ \([-6;\ 0]\)
- \((-6;\ 0)\)
- \([-6;\ 0)\)
- \((-6;\ 0]\)
= "Mayor que" / "menor que": paréntesis. "Mayor o igual" / "menor o igual": corchete. El infinito siempre lleva paréntesis. {int:[-6;0]}
? ¿Qué intervalo representa «todos los números reales mayores que 1»?
+ \((1;\ +\infty)\)
- \([1;\ +\infty)\)
- \((-\infty;\ 1)\)
- \((-\infty;\ 1]\)
= "Mayor que" / "menor que": paréntesis. "Mayor o igual" / "menor o igual": corchete. El infinito siempre lleva paréntesis. {int:(1;+inf)}
? Aproximá \(-\frac{5}{3}\) a los centésimos (0,01). ¿Cuál es el redondeo y cuál el truncamiento?
+ Redondeo: \(-1{,}67\) · Truncamiento: \(-1{,}66\)
- Redondeo: \(-1{,}66\) · Truncamiento: \(-1{,}67\)
- Redondeo: \(-1{,}7\) · Truncamiento: \(-1{,}6\)
- Redondeo: \(-1{,}667\) · Truncamiento: \(-1{,}666\)
= \(-\frac{5}{3}\) = \(-1{,}66666\)… Truncamiento: se corta sin mirar lo que sigue. Redondeo: se mira la cifra siguiente (si es 5 o más, se sube).
? Aproximá \(-5{,}1287\) a los milésimos (0,001). ¿Cuál es el redondeo y cuál el truncamiento?
+ Redondeo: \(-5{,}129\) · Truncamiento: \(-5{,}128\)
- Redondeo: \(-5{,}128\) · Truncamiento: \(-5{,}129\)
- Redondeo: \(-5{,}13\) · Truncamiento: \(-5{,}12\)
- Redondeo y truncamiento: \(-5{,}129\)
= Miramos la cuarta cifra decimal para redondear.
? Resolvé: \(\left[\frac{1}{\sqrt[3]{64}\cdot\sqrt{9}}\cdot 0{,}\overline{6}\right] \div \left[(0{,}\overline{7} - 0{,}\overline{4})\cdot \frac{4}{3}\right]\)
+ \(\frac{1}{8}\)
- \(8\)
- \(\frac{1}{4}\)
- \(\frac{1}{16}\)
= \(\sqrt[3]{64}\cdot\sqrt{9} = 4\cdot 3 = 12\). Periódicos: \(0{,}\overline{6} = \frac{6}{9}\), \(0{,}\overline{7} = \frac{7}{9}\), \(0{,}\overline{4} = \frac{4}{9}\). Se resuelve cada corchete y al final la división.
? Resolvé: \(\left\{\left[\left(\frac{2}{3}\right)^2\cdot\sqrt[4]{81} + \frac{1}{3}\right]\cdot 0{,}\overline{5}\right\} \div 0{,}\overline{8}\)
+ \(\frac{25}{24}\)
- \(\frac{65}{24}\)
- \(\frac{24}{25}\)
- \(\frac{25}{12}\)
= \(\left(\frac{2}{3}\right)^2 = \frac{4}{9}\), \(\sqrt[4]{81} = 3\). Corchete: \(\frac{4}{3} + \frac{1}{3} = \frac{5}{3}\). Después se multiplica por \(\frac{5}{9}\) y se divide por \(\frac{8}{9}\).
@ Números irracionales
? Resolvé y simplificá: \(\left(8 - \sqrt{2}\right)^2 + \left(\sqrt{50}\cdot\sqrt[3]{216}\right) \div \sqrt[6]{729} - \sqrt{2}\left(\sqrt{2} - 9\right)\)
+ \(64 + 3\sqrt{2}\)
- \(64 - 15\sqrt{2}\)
- \(60 + 3\sqrt{2}\)
- \(64 - \frac{9}{2}\sqrt{2}\)
= Bloque 1: \(\left(8 - \sqrt{2}\right)^2 = 66 - 16\sqrt{2}\). Bloque 2: \(\sqrt{50} = 5\sqrt{2}\), \(\sqrt[3]{216} = 6\), \(\sqrt[6]{729} = 3\), queda \(10\sqrt{2}\). Bloque 3: \(2 - 9\sqrt{2}\).
? Resolvé y racionalizá: \(\frac{\sqrt{45} - \sqrt{5} + \sqrt{20}\cdot\sqrt{5}}{\sqrt{7} + \sqrt{5}}\)
+ \(\sqrt{35} - 5 - 5\sqrt{5} + 5\sqrt{7}\)
- \(5 + \sqrt{35} + 5\sqrt{5} + 5\sqrt{7}\)
- \(\frac{1}{6}\sqrt{35} - \frac{5}{6} - \frac{5}{6}\sqrt{5} + \frac{5}{6}\sqrt{7}\)
- \(2\sqrt{35} - 10 - 10\sqrt{5} + 10\sqrt{7}\)
= Numerador: \(10 + 2\sqrt{5}\). Se multiplica arriba y abajo por el conjugado \(\sqrt{7} - \sqrt{5}\); abajo queda \(7 - 5 = 2\).
? Resolvé y simplificá: \(\left(3 + \sqrt{5}\right)^2 + \left(\sqrt{20}\cdot\sqrt[3]{1000}\right) \div \sqrt[6]{15625} - \frac{15\sqrt{5}}{\sqrt{12} - \sqrt{3}}\)
+ \(14 - 5\sqrt{15} + 10\sqrt{5}\)
- \(14 + 5\sqrt{15} + 10\sqrt{5}\)
- \(14 - 5\sqrt{15} + 4\sqrt{5}\)
- \(14 - 5\sqrt{15} + 7\sqrt{5}\)
= \(\left(3 + \sqrt{5}\right)^2 = 14 + 6\sqrt{5}\). El cociente de raíces da \(4\sqrt{5}\). Abajo: \(\sqrt{12} - \sqrt{3} = \sqrt{3}\); al racionalizar, la última fracción da \(5\sqrt{15}\).
? Resolvé: \(4\sqrt{20} + \sqrt{45} - \sqrt{80}\)
+ \(7\sqrt{5}\)
- \(4\sqrt{5}\)
- \(9\sqrt{5}\)
- \(5\sqrt{5}\)
= Primero se simplifica cada radical: \(\sqrt{20} = 2\sqrt{5}\), \(\sqrt{45} = 3\sqrt{5}\), \(\sqrt{80} = 4\sqrt{5}\). Después se suman los coeficientes.
@ Números complejos
? Resolvé: \(\frac{i^{61} - (1 - i)}{(1 - i^{87}) - (1 - i)}\)
+ \(1 + \frac{1}{2}i\)
- \(1 - \frac{1}{2}i\)
- \(-1 - \frac{1}{2}i\)
- \(\frac{1}{2} + i\)
= \(i^{61} = i\) y \(i^{87} = -i\). Numerador: \(-1 + 2i\). Denominador: \(2i\). Se multiplica por el conjugado del denominador.
? Resolvé: \(\frac{3 - 4i^{145}}{(1 + i^{57})(3 - i^{103})}\)
+ \(-\frac{1}{2} - i\)
- \(-\frac{1}{2} + i\)
- \(\frac{1}{2} + i\)
- \(-1 - \frac{1}{2}i\)
= \(i^{145} = i\), \(i^{57} = i\), \(i^{103} = -i\). Numerador: \(3 - 4i\). Denominador: \((1 + i)(3 + i) = 2 + 4i\). Se multiplica por el conjugado del denominador.
? Resolvé: \(\frac{i^{160}\cdot(i^{55} - 8i^{152})}{(-1 + 3i)(i^{68} - i)}\)
+ \(-1 + \frac{3}{2}i\)
- \(-1 - \frac{3}{2}i\)
- \(1 - \frac{3}{2}i\)
- \(\frac{3}{2} - i\)
= Potencias: \(i^{160} = 1\), \(i^{55} = -i\), \(i^{152} = 1\), \(i^{68} = 1\). Numerador: \(-8 - i\). Denominador: \(2 + 4i\). Se multiplica por el conjugado del denominador.
? ¿Cuánto da \(i^{66} + i^{95}\)?
+ \(-1 - i\)
- \(1 + i\)
- \(1 - i\)
- \(-1 + i\)
= 66 ÷ 4 da resto 2: \(i^{66} = -1\). 95 ÷ 4 da resto 3: \(i^{95} = -i\).
@ Función polinómica
? En el intervalo \((-5;\ 1)\), ¿qué podés asegurar de \(f(x) = x^{3} + 3x^{2} - 46x + 72\) usando el Teorema de Bolzano?
+ \(f(-5) = 252\) y \(f(1) = 30\): mismo signo, **no garantiza** que haya raíz
- \(f(-5) = 252\) y \(f(1) = 30\): distinto signo, **garantiza** que hay raíz
- \(f(-5) = -252\) y \(f(1) = 30\): distinto signo, **garantiza** que hay raíz
- \(f(-5) = 252\) y \(f(1) = 30\): asegura que **no hay** raíz
= Se reemplaza cada extremo en la función y se comparan los signos. Si son distintos, hay al menos una raíz en el intervalo; si son iguales, el teorema no asegura nada.
? En el intervalo \((-5;\ 1)\), ¿qué podés asegurar de \(f(x) = x^{2} + 3x + 15\) usando el Teorema de Bolzano?
+ \(f(-5) = 25\) y \(f(1) = 19\): mismo signo, **no garantiza** que haya raíz
- \(f(-5) = 25\) y \(f(1) = 19\): distinto signo, **garantiza** que hay raíz
- \(f(-5) = -25\) y \(f(1) = 19\): distinto signo, **garantiza** que hay raíz
- \(f(-5) = 25\) y \(f(1) = 19\): asegura que **no hay** raíz
= Se reemplaza cada extremo en la función y se comparan los signos. Si son distintos, hay al menos una raíz en el intervalo; si son iguales, el teorema no asegura nada.
? En el intervalo \((-5;\ 1)\), ¿qué podés asegurar de \(f(x) = x^{3} + 8x^{2} - 5x - 84\) usando el Teorema de Bolzano?
+ \(f(-5) = 16\) y \(f(1) = -80\): distinto signo, **garantiza** que hay raíz
- \(f(-5) = 16\) y \(f(1) = -80\): mismo signo, **no garantiza** que haya raíz
- \(f(-5) = -16\) y \(f(1) = -80\): mismo signo, **no garantiza** que haya raíz
- \(f(-5) = 16\) y \(f(1) = -80\): asegura que hay **exactamente una** raíz
= Se reemplaza cada extremo en la función y se comparan los signos. Si son distintos, hay al menos una raíz en el intervalo; si son iguales, el teorema no asegura nada.
? Factorizá en forma completa con la Regla de Ruffini: \(f(x) = x^{4} - 5x^{3} + x^{2} + 21x - 18\)
+ \(f(x) = (x + 2)(x - 1)(x - 3)^{2}\)
- \(f(x) = (x - 2)(x + 1)(x + 3)^{2}\)
- \(f(x) = (x + 2)^{2}(x - 1)^{2}(x - 3)\)
- \(f(x) = (x + 2)(x - 1)(x + 3)^{2}\)
= Se prueba con divisores del término independiente hasta que el resto da 0, y se repite con el cociente. El último cociente de grado 2 se factoriza con la resolvente.
? Para \(f(x) = (x + 2)(x - 1)(x - 3)^{2}\), ¿cuáles son los conjuntos de positividad y de negatividad?
+ \(C^+ = (-\infty;\ -2) \cup (1;\ 3) \cup (3;\ +\infty) \qquad C^- = (-2;\ 1)\)
- \(C^+ = (-2;\ 1) \qquad C^- = (-\infty;\ -2) \cup (1;\ 3) \cup (3;\ +\infty)\)
- \(C^+ = (-\infty;\ -2) \cup (-2;\ 1) \cup (1;\ 3) \qquad C^- = (3;\ +\infty)\)
- \(C^+ = (3;\ +\infty) \qquad C^- = (-\infty;\ -2) \cup (-2;\ 1) \cup (1;\ 3)\)
= Se elige un valor de prueba en cada intervalo y se reemplaza en la función factorizada: \((-\infty;\ -2)\): +, \((-2;\ 1)\): −, \((1;\ 3)\): +, \((3;\ +\infty)\): +. Ojo: en la raíz doble la función **rebota** y no cambia de signo.
? ¿Cuál es la ordenada al origen de \(f(x) = (x + 2)(x - 1)(x - 3)^{2}\)?
+ \((0;\ -18)\)
- \((0;\ 18)\)
- \((-18;\ 0)\)
- \((0;\ -9)\)
= \(f(0) = -18\): se reemplaza \(x = 0\) en la fórmula.
? ¿Cuál es el gráfico de \(f(x) = (x + 2)(x - 1)(x - 3)^{2}\)?
+ {poly:1;-2:1,1:1,3:2}
- {poly:-1;-2:1,1:1,3:2}
- {poly:1;-2:2,1:1,3:1}
- {poly:1;-2:1,1:2,3:1}
= Grado 4 con coeficiente positivo: las dos puntas hacia arriba. La raíz doble **rebota** y las simples **cortan**. Ordenada al origen \((0;\ -18)\).
@ Teorema de Thales
? Las rectas \(ad\), \(be\) y \(cf\) son paralelas. \(df = 14\) · \(de = 8\) · \(ab = x + 2\) · \(bc = x - 1\). ¿Cuánto valen \(x\), \(ab\) y \(bc\)? {fig:th1}
+ \(x = 10\quad ab = 12\quad bc = 9\)
- \(x = 11\quad ab = 13\quad bc = 10\)
- \(x = 9\quad ab = 11\quad bc = 8\)
- \(x = 10\quad ab = 9\quad bc = 12\)
= \(ef = 14 - 8 = 6\). \(\frac{x + 2}{x - 1} = \frac{8}{6}\), entonces \(6(x + 2) = 8(x - 1)\).
? Las rectas \(A\) y \(B\) son paralelas y las transversales se cruzan en \(c\). \(cd = 2\) · \(ce = 3\) · \(ac = x + 4\) · \(bc = 2x - 1\). ¿Cuánto valen \(x\), \(ac\) y \(bc\)? {fig:th2}
+ \(x = 14\quad ac = 18\quad bc = 27\)
- \(x = 15\quad ac = 19\quad bc = 29\)
- \(x = 14\quad ac = 27\quad bc = 18\)
- \(x = 13\quad ac = 17\quad bc = 25\)
= \(\frac{ac}{cd} = \frac{bc}{ce}\): \(\frac{x + 4}{2} = \frac{2x - 1}{3}\), entonces \(3(x + 4) = 2(2x - 1)\).
? En el triángulo \(abc\), la recta \(mn\) es paralela a \(ab\). \(ac = 5\) · \(bc = 9\) · \(ma = x + 2\) · \(nb = 2x - 1\). ¿Cuánto valen \(x\), \(ma\) y \(nb\)? {fig:th3}
+ \(x = 23\quad ma = 25\quad nb = 45\)
- \(x = 24\quad ma = 26\quad nb = 47\)
- \(x = 23\quad ma = 45\quad nb = 25\)
- \(x = 22\quad ma = 24\quad nb = 43\)
= \(\frac{ma}{ac} = \frac{nb}{bc}\): \(\frac{x + 2}{5} = \frac{2x - 1}{9}\), entonces \(9(x + 2) = 5(2x - 1)\).
@ Semejanza de triángulos
? Completá: Dos triángulos son semejantes si tienen dos lados respectivamente proporcionales y el ángulo ______ entre ellos congruente. Este criterio se llama ______.
+ comprendido · LAL
- opuesto · LAL
- comprendido · LLL
- agudo · AA
= Repasá los criterios en la pestaña Aprendé y practicá.
? Completá: En los triángulos semejantes, los lados correspondientes se oponen a ángulos ______.
+ congruentes
- complementarios
- suplementarios
- proporcionales
= Repasá los criterios en la pestaña Aprendé y practicá.
? ¿Son semejantes? \(abc\): \(ab = 3\), \(bc = 5\), \(\hat{b} = 80^\circ\) · \(def\): \(de = 12\), \(ef = 20\), \(\hat{e} = 80^\circ\)
+ Sí, por criterio LAL, razón \(\frac{1}{4}\)
- Sí, por criterio LLL, razón \(\frac{1}{4}\)
- Sí, por criterio LAL, razón \(4\)
- No se puede saber: falta el tercer lado
= Razones de los lados que forman el ángulo comprendido: \(\frac{3}{12} = \frac{1}{4}\) y \(\frac{5}{20} = \frac{1}{4}\). Son iguales y el ángulo comprendido es el mismo.
? ¿Son semejantes? \(abc\): \(\hat{a} = 28^\circ\), \(\hat{b} = 104^\circ\) · \(def\): \(\hat{d} = 48^\circ\), \(\hat{f} = 104^\circ\)
+ Sí, por criterio AA
- Sí, por criterio LAL
- No, porque los ángulos dados son distintos
- No se puede saber sin conocer los lados
= Terceros ángulos: \(\hat{c} = 48^\circ\) y \(\hat{e} = 28^\circ\). Los dos triángulos tienen 28°, 104° y 48°.
? ¿Son semejantes? \(abc\): \(ab = 7\), \(bc = 8\), \(ca = 10\) · \(def\): \(de = 14\), \(ef = 16\), \(fd = 21\)
+ No son semejantes
- Sí, por criterio LLL, razón \(\frac{1}{2}\)
- Sí, por criterio LAL, razón \(\frac{1}{2}\)
- Sí, por criterio AA
= Razones: \(\frac{7}{14} = \frac{1}{2}\), \(\frac{8}{16} = \frac{1}{2}\), \(\frac{10}{21}\). No son todas iguales.
? ¿Son semejantes? \(abc\): \(ab = 10\), \(bc = 12\), \(ca = 16\) · \(def\): \(de = 15\), \(ef = 18\), \(fd = 24\)
+ Sí, por criterio LLL, razón \(\frac{2}{3}\)
- Sí, por criterio LLL, razón \(\frac{3}{2}\)
- Sí, por criterio LAL, razón \(\frac{2}{3}\)
- No son semejantes
= Razones: \(\frac{10}{15} = \frac{2}{3}\), \(\frac{12}{18} = \frac{2}{3}\), \(\frac{16}{24} = \frac{2}{3}\). Las tres son iguales.
`;
