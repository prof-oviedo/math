// Contenido de "Aprendé y practicá" de 5.º año (formato explicado en notes.js)
window.AP5=String.raw`
# re | Números | Números reales
> Para repasar y practicar **Números reales**: clasificación en conjuntos numéricos, intervalos, aproximación por redondeo y truncamiento, y cálculos combinados. Cada tema tiene la teoría explicada, un ejemplo resuelto paso a paso y ejercicios con sus soluciones, para que puedas autocorregirte.
## Conjuntos numéricos: ℕ, ℤ, ℚ, I, ℝ
T: Los números que usamos se organizan en conjuntos, cada uno contenido dentro del siguiente:
R: Naturales (ℕ) :: los números que usamos para contar: \(1, 2, 3, 4, 5\dots\)
R: Enteros (ℤ) :: los naturales, sus opuestos negativos y el cero: \(\dots, -3, -2, -1, 0, 1, 2, 3\dots\) Todo número natural es también entero.
R: Racionales (ℚ) :: todo número que se puede escribir como una fracción \(\frac{a}{b}\), con \(a\) y \(b\) enteros y \(b \neq 0\). Acá entran los enteros, las fracciones, los decimales exactos (como \(1,5\)) y los decimales periódicos (como \(0{,}\overline{3}\)). Todo número entero es también racional.
R: Irracionales (I) :: los números que **no** se pueden escribir como una fracción: tienen infinitas cifras decimales que no se repiten en ningún patrón. Los más comunes son las raíces que no dan un resultado exacto (como \(\sqrt{2}\), \(\sqrt{6}\), \(\sqrt{10}\)) y el número \(\pi\). Un número nunca puede ser racional e irracional a la vez.
R: Reales (ℝ) :: la unión de los racionales y los irracionales. Todo número que vamos a usar en la materia es real.
T: **Resumen:** \(\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}\), y además \(\mathbb{I} \subset \mathbb{R}\) (pero I y ℚ no se tocan: ningún número está en los dos a la vez).
H: ¿Cómo decido dónde está un número? Preguntate en este orden:
R: 1 :: ¿Tiene infinitas cifras decimales que no se repiten (como una raíz no exacta o \(\pi\))? Entonces es **irracional** (y real). Ahí termina.
R: 2 :: Si no es irracional: ¿se puede escribir como fracción (enteros, fracciones, decimales exactos y periódicos)? Entonces es **racional** (y real).
R: 3 :: ¿Es un número entero (sin parte decimal)? Entonces es también **entero**.
R: 4 :: ¿Es positivo y se usa para contar (sin el cero)? Entonces es también **natural**.
E: Clasificar estos 5 números
P: \(\sqrt{25} = 5\): es un número natural, por lo tanto también entero, racional y real. Pertenece a ℕ, ℤ, ℚ, ℝ.
P: \(-\frac{3}{4}\): es una fracción negativa, se puede escribir como \(\frac{a}{b}\), por lo tanto es racional y real (no es entero). Pertenece a ℚ, ℝ.
P: \(1,5\): es un decimal exacto, \(1,5 = \frac{3}{2}\), se puede escribir como fracción. Pertenece a ℚ, ℝ.
P: \(\sqrt{6}\): 6 no es un cuadrado perfecto (ningún entero al cuadrado da 6), entonces la raíz da un decimal infinito no periódico. Pertenece a I, ℝ.
P: \(-9\): es un entero negativo, por lo tanto también racional y real (no es natural porque es negativo). Pertenece a ℤ, ℚ, ℝ.
A: \(\sqrt{25}\): ℕ, ℤ, ℚ, ℝ · \(-\frac{3}{4}\): ℚ, ℝ · \(1,5\): ℚ, ℝ · \(\sqrt{6}\): I, ℝ · \(-9\): ℤ, ℚ, ℝ
X: Marquen a qué conjuntos pertenece cada número de las columnas. Cuando terminen, toquen **Corregir**.
DIV: @ℕ,ℤ,ℚ,I,ℝ | √49:ℕ,ℤ,ℚ,ℝ | −2/9:ℚ,ℝ | 0,8̅3̅:ℚ,ℝ | √13:I,ℝ | −15:ℤ,ℚ,ℝ | 4,2:ℚ,ℝ | π:I,ℝ | √100:ℕ,ℤ,ℚ,ℝ
## Intervalos
T: Un **intervalo** es un conjunto de números reales formado por todos los números comprendidos entre dos extremos. Sirve para escribir en forma abreviada conjuntos como "todos los reales mayores que 3".
R: Abierto \((a;\ b)\) :: no incluye los extremos. Se usan **paréntesis**. En la recta: círculo vacío en cada extremo. {int:(-2;3)}
R: Cerrado \([a;\ b]\) :: incluye los dos extremos. Se usan **corchetes**. En la recta: círculo lleno en cada extremo. {int:[-2;3]}
R: Semiabierto :: incluye un extremo y el otro no, por ejemplo \((a;\ b]\) o \([a;\ b)\). {int:[-2;3)}
R: Infinito :: cuando no hay un extremo se usa \(\infty\), que **siempre lleva paréntesis** (nunca corchete): \((a;\ +\infty)\) o \((-\infty;\ b]\). {int:(-inf;3]}
T: **Para traducir:** "mayor que" / "menor que" → paréntesis (no se incluye). "Mayor o igual que" / "menor o igual que" → corchete (sí se incluye). El número menor siempre se escribe primero.
E: «Todos los números reales mayores que 1 y menores o iguales que 7.»
P: En símbolos: \(\{x \in \mathbb{R} \ /\ 1 < x \le 7\}\)
P: "Mayor que 1" no incluye el 1: **paréntesis** en el 1.
P: "Menor o igual que 7" sí incluye el 7: **corchete** en el 7.
P: En la recta: círculo vacío en 1, círculo lleno en 7, y se pinta el segmento entre ambos. {int:(1;7]}
A: \((1;\ 7]\)
X: Expresen cada conjunto como intervalo y represéntenlo en la recta numérica.
I: «Todos los números reales mayores o iguales que −3 y menores que 4.» || \([-3;\ 4)\) {int:[-3;4)}
I: «Todos los números reales menores que 5.» || \((-\infty;\ 5)\) {int:(-inf;5)}
I: «Todos los números reales mayores que −2.» || \((-2;\ +\infty)\) {int:(-2;+inf)}
I: «Todos los números reales mayores o iguales que 0 y menores o iguales que 10.» || \([0;\ 10]\) {int:[0;10]}
I: Ahora al revés: describan con palabras qué representa el intervalo \([-5;\ 2)\). || Todos los números reales mayores o iguales que −5 y menores que 2.
## Aproximación: truncamiento y redondeo
T: Cuando un número tiene muchas cifras decimales (o infinitas), conviene aproximarlo a una cierta cantidad de decimales. Hay dos formas:
R: Truncamiento :: se "corta" el número en la cifra decimal pedida, **sin mirar** las cifras que siguen.
R: Redondeo :: se mira la cifra decimal **siguiente** a la que queremos conservar. Si es **5 o más**, la última cifra que queda aumenta en 1. Si es **menor que 5**, queda igual.
T: Para un número negativo se trabaja igual mirando los decimales (sin confundirse con el signo): por ejemplo, \(-2,37\) redondeado a los décimos es \(-2,4\), porque la cifra siguiente, 7, es mayor o igual que 5.
E: Aproximar \(\frac{8}{3}\) a los décimos, centésimos y milésimos
P: Lo expresamos como decimal: \(\frac{8}{3} = 2,6666666\dots\) (periódico).
P: **Truncamiento** (se corta sin mirar lo que sigue): décimos \(2,6\) · centésimos \(2,66\) · milésimos \(2,666\)
P: **Redondeo** (la cifra siguiente siempre es \(6 \ge 5\), así que siempre se sube): décimos \(2,7\) · centésimos \(2,67\) · milésimos \(2,667\)
A: Redondeo: \(2,7\) / \(2,67\) / \(2,667\). Truncamiento: \(2,6\) / \(2,66\) / \(2,666\)
X: Aproximen cada número a los décimos (0,1), centésimos (0,01) y milésimos (0,001), por redondeo y por truncamiento.
I: \(\frac{5}{9}\) || \(\frac{5}{9} = 0,5555\dots\) Redondeo: \(0,6\) / \(0,56\) / \(0,556\). Truncamiento: \(0,5\) / \(0,55\) / \(0,555\)
I: \(-\frac{7}{6}\) || \(-\frac{7}{6} = -1,1666\dots\) Redondeo: \(-1,2\) / \(-1,17\) / \(-1,167\). Truncamiento: \(-1,1\) / \(-1,16\) / \(-1,166\)
I: \(\sqrt{8}\) || \(\sqrt{8} = 2,8284\dots\) Redondeo: \(2,8\) / \(2,83\) / \(2,828\). Truncamiento: \(2,8\) / \(2,82\) / \(2,828\)
## Cálculos combinados con números reales
T: En un cálculo combinado aparecen varias operaciones juntas (raíces, potencias, decimales periódicos, fracciones) y hay que resolverlas respetando un orden:
R: 1 :: Primero se resuelven las **raíces y potencias**.
R: 2 :: Todo **decimal periódico** se pasa primero a su fracción correspondiente, para poder operar con exactitud.
R: 3 :: Se resuelve lo que está dentro de cada **paréntesis, corchete o llave**, empezando por el más interno.
R: 4 :: Se resuelven las **multiplicaciones y divisiones** en el orden en que aparecen.
R: 5 :: Se resuelven las **sumas y restas**.
R: 6 :: El resultado final se deja como **fracción irreducible** (simplificada al máximo).
T: **Recordá:** un decimal periódico puro de una cifra se pasa a fracción poniendo esa cifra sobre 9: \(0{,}\overline{3} = \frac{3}{9} = \frac{1}{3}\), \(0{,}\overline{7} = \frac{7}{9}\).
E: \(\left[\frac{1}{\sqrt[3]{8}\cdot\sqrt{9}}\cdot 0{,}\overline{6}\right] \div \left[(0{,}\overline{7} - 0{,}\overline{3})\cdot\frac{3}{2}\right]\)
P: **Raíces:** \(\sqrt[3]{8} = 2\) y \(\sqrt{9} = 3\), entonces el producto da \(2\cdot 3 = 6\) y queda \(\frac{1}{6}\).
P: **Periódicos a fracción:** \(0{,}\overline{6} = \frac{6}{9} = \frac{2}{3}\) · \(0{,}\overline{7} = \frac{7}{9}\) · \(0{,}\overline{3} = \frac{3}{9}\)
P: **Primer corchete:** \(\frac{1}{6}\cdot\frac{2}{3} = \frac{2}{18} = \frac{1}{9}\)
P: **Segundo corchete:** \(\left(\frac{7}{9} - \frac{3}{9}\right)\cdot\frac{3}{2} = \frac{4}{9}\cdot\frac{3}{2} = \frac{12}{18} = \frac{2}{3}\)
P: **División final:** \(\frac{1}{9} \div \frac{2}{3} = \frac{1}{9}\cdot\frac{3}{2} = \frac{3}{18} = \frac{1}{6}\)
A: \(\frac{1}{6}\)
X: Resuelvan aplicando el orden de los pasos anteriores.
I: \(\left[\frac{1}{\sqrt[3]{27}\cdot\sqrt{9}}\cdot 0{,}\overline{4}\right] \div \left[(0{,}\overline{6} - 0{,}\overline{2})\cdot 2\right]\) || Raíces: \(3\cdot 3 = 9\). \(\left[\frac{1}{9}\cdot\frac{4}{9}\right] \div \left[\frac{4}{9}\cdot 2\right] = \frac{4}{81} \div \frac{8}{9} = \frac{4}{81}\cdot\frac{9}{8} = \frac{1}{18}\)
I: \(\left[\frac{1}{\sqrt[3]{64}\cdot\sqrt{36}}\cdot 0{,}\overline{3}\right] \div \left[(0{,}\overline{8} - 0{,}\overline{7})\cdot 2\right]\) || Raíces: \(4\cdot 6 = 24\). \(\left[\frac{1}{24}\cdot\frac{1}{3}\right] \div \left[\frac{1}{9}\cdot 2\right] = \frac{1}{72} \div \frac{2}{9} = \frac{1}{72}\cdot\frac{9}{2} = \frac{1}{16}\)
I: \(\left\{\left[\left(\frac{1}{4}\right)^2\cdot\sqrt[4]{81} + \frac{1}{3}\right]\cdot 0{,}\overline{6}\right\} \div 0{,}\overline{5}\) || \(\left(\frac{1}{4}\right)^2 = \frac{1}{16}\), \(\sqrt[4]{81} = 3\). \(\left[\frac{3}{16} + \frac{1}{3}\right] = \frac{25}{48}\). \(\frac{25}{48}\cdot\frac{2}{3} = \frac{25}{72}\). \(\frac{25}{72} \div \frac{5}{9} = \frac{25}{72}\cdot\frac{9}{5} = \frac{5}{8}\)
I: \(\left\{\left[\left(\frac{1}{4}\right)^2\cdot\sqrt[4]{1296} + \frac{1}{8}\right]\cdot 0{,}\overline{7}\right\} \div 0{,}\overline{6}\) || \(\sqrt[4]{1296} = 6\). \(\left[\frac{6}{16} + \frac{1}{8}\right] = \frac{1}{2}\). \(\frac{1}{2}\cdot\frac{7}{9} = \frac{7}{18}\). \(\frac{7}{18} \div \frac{2}{3} = \frac{7}{18}\cdot\frac{3}{2} = \frac{7}{12}\)

# irr | Números | Números irracionales
> Para repasar y practicar las **operaciones con radicales**: propiedades, suma y resta, multiplicación y división (incluso de distinto índice), racionalización de denominadores y cuadrado de un binomio. Al final hay una práctica combinada como la de la evaluación. Cada tema tiene la teoría explicada, un ejemplo resuelto paso a paso y ejercicios con sus soluciones.
## ¿Qué es un número irracional?
T: Un número **irracional** no se puede escribir como una fracción de dos enteros. Su expresión decimal tiene infinitas cifras que no forman ningún patrón que se repita (a diferencia de un decimal periódico).
T: Vamos a trabajar sobre todo con las **raíces no exactas**: \(\sqrt[n]{a}\) es irracional cuando \(a\) no es una potencia n-ésima perfecta. Por ejemplo, \(\sqrt{7}\) es irracional porque ningún entero al cuadrado da 7; en cambio \(\sqrt{49} = 7\) es racional. También es irracional el número \(\pi\).
R: En \(\sqrt[n]{a}\), \(n\) :: es el **índice** (si no se escribe, es 2: raíz cuadrada).
R: \(a\) :: es el **radicando**.
X: ¿Cuáles de los siguientes números son irracionales?
I: \(\sqrt{10}\) || Irracional: 10 no es un cuadrado perfecto.
I: \(\sqrt{49}\) || Racional: \(\sqrt{49} = 7\).
I: \(3,75\) || Racional: es un decimal exacto, \(3,75 = \frac{15}{4}\).
I: \(\pi\) || Irracional.
I: \(\sqrt{21}\) || Irracional: 21 no es un cuadrado perfecto.
## Propiedades de los radicales
R: Raíz de un producto :: \(\sqrt[n]{a\cdot b} = \sqrt[n]{a}\cdot\sqrt[n]{b}\)
R: Raíz de un cociente :: \(\sqrt[n]{a \div b} = \sqrt[n]{a} \div \sqrt[n]{b}\)
R: Raíz de una raíz :: \(\sqrt[m]{\sqrt[n]{a}} = \sqrt[m\cdot n]{a}\): se multiplican los índices.
R: Potencia de una raíz :: \(\left(\sqrt[n]{a}\right)^n = a\): la potencia "deshace" la raíz del mismo índice.
R: Extraer factores :: si el radicando tiene un factor que es una potencia n-ésima perfecta, ese factor "sale" de la raíz: \(\sqrt[n]{a^n\cdot b} = a\,\sqrt[n]{b}\).
E: Ejemplos de cada propiedad
P: Producto: \(\sqrt{36} = \sqrt{4\cdot 9} = \sqrt{4}\cdot\sqrt{9} = 2\cdot 3 = 6\)
P: Cociente: \(\sqrt{\frac{16}{4}} = \frac{\sqrt{16}}{\sqrt{4}} = \frac{4}{2} = 2\)
P: Raíz de raíz: \(\sqrt{\sqrt[4]{81}} = \sqrt[8]{81} = \sqrt[8]{3^4} = \sqrt{3}\) (el exponente \(\frac{4}{8}\) se simplifica a \(\frac{1}{2}\)).
P: Potencia de una raíz: \(\left(\sqrt{5}\right)^2 = 5\) · \(\left(\sqrt[3]{2}\right)^3 = 2\)
P: Extraer factores: \(\sqrt{50} = \sqrt{25\cdot 2} = 5\sqrt{2}\) · \(\sqrt{72} = \sqrt{36\cdot 2} = 6\sqrt{2}\) · \(\sqrt{48} = \sqrt{16\cdot 3} = 4\sqrt{3}\)
X: Resuelvan aplicando las propiedades.
I: \(\sqrt{5}\cdot\sqrt{20}\) || \(\sqrt{100} = 10\)
I: \(\sqrt{98} \div \sqrt{2}\) || \(\sqrt{49} = 7\)
I: \(\sqrt[3]{4}\cdot\sqrt[3]{16}\) || \(\sqrt[3]{64} = 4\)
I: \(\sqrt[3]{250} \div \sqrt[3]{2}\) || \(\sqrt[3]{125} = 5\)
I: Simplificar \(\sqrt{32}\) || \(\sqrt{16\cdot 2} = 4\sqrt{2}\)
I: Simplificar \(\sqrt{75}\) || \(\sqrt{25\cdot 3} = 5\sqrt{3}\)
I: Simplificar \(\sqrt{90}\) || \(\sqrt{9\cdot 10} = 3\sqrt{10}\)
## Suma y resta de radicales
T: Para sumar o restar radicales tienen que ser **semejantes**: el mismo índice y el mismo radicando. Si lo son, se suman o restan los números que multiplican a la raíz y la raíz queda igual (como \(3x + 2x = 5x\)).
T: Muchas veces no parecen semejantes, pero lo son **después de simplificarlos**. Por eso el primer paso siempre es simplificar cada radical.
E: \(2\sqrt{12} + \sqrt{27} - \sqrt{3}\)
P: Simplificamos cada radical: \(\sqrt{12} = \sqrt{4\cdot 3} = 2\sqrt{3}\) · \(\sqrt{27} = \sqrt{9\cdot 3} = 3\sqrt{3}\)
P: Reemplazamos: \(2\cdot 2\sqrt{3} + 3\sqrt{3} - \sqrt{3} = 4\sqrt{3} + 3\sqrt{3} - \sqrt{3}\)
P: Ahora son semejantes: \((4 + 3 - 1)\sqrt{3}\)
A: \(6\sqrt{3}\)
X: Resuelvan.
I: \(3\sqrt{8} - \sqrt{50} + 2\sqrt{2}\) || \(3\cdot 2\sqrt{2} - 5\sqrt{2} + 2\sqrt{2} = (6 - 5 + 2)\sqrt{2} = 3\sqrt{2}\)
I: \(\sqrt{75} + 2\sqrt{27} - \sqrt{12}\) || \(5\sqrt{3} + 2\cdot 3\sqrt{3} - 2\sqrt{3} = (5 + 6 - 2)\sqrt{3} = 9\sqrt{3}\)
## Multiplicación y división de radicales
R: Igual índice :: se multiplican (o dividen) los radicandos y queda el mismo índice: \(\sqrt[n]{a}\cdot\sqrt[n]{b} = \sqrt[n]{a\cdot b}\).
R: Distinto índice :: primero hay que llevar las raíces a un **índice común** (el mínimo común múltiplo de los índices). Para cambiar el índice, se multiplican el índice y el exponente del radicando por el mismo número (como cuando amplificamos una fracción): \(\sqrt[n]{a^m} = \sqrt[n\cdot k]{a^{m\cdot k}}\).
H: Pasos para distinto índice
R: 1 :: Buscar el índice común.
R: 2 :: Reescribir cada raíz con ese índice, multiplicando el exponente del radicando en la misma proporción.
R: 3 :: Multiplicar o dividir los radicandos.
R: 4 :: Simplificar el resultado si se puede.
E: \(\sqrt{2}\cdot\sqrt[3]{4}\) (índices 2 y 3)
P: Índice común: el mínimo común múltiplo de 2 y 3 es **6**.
P: \(\sqrt{2} = \sqrt[6]{2^3} = \sqrt[6]{8}\) (multiplicamos índice y exponente por 3) · \(\sqrt[3]{4} = \sqrt[6]{4^2} = \sqrt[6]{16}\) (por 2)
P: Mismo índice, multiplicamos los radicandos: \(\sqrt[6]{8}\cdot\sqrt[6]{16} = \sqrt[6]{128}\)
P: Simplificamos: \(\sqrt[6]{128} = \sqrt[6]{2^6\cdot 2} = 2\sqrt[6]{2}\)
A: \(2\sqrt[6]{2}\)
X: Resuelvan.
I: \(\sqrt[3]{9} \div \sqrt{3}\) || Índice común 6: \(\sqrt[3]{9} = \sqrt[6]{81}\) y \(\sqrt{3} = \sqrt[6]{27}\). \(\sqrt[6]{81 \div 27} = \sqrt[6]{3}\)
I: \(\sqrt[3]{9}\cdot\sqrt[3]{3}\) || Igual índice: \(\sqrt[3]{27} = 3\)
## Racionalización de denominadores
T: **Racionalizar** es transformar una fracción con raíz en el denominador en otra equivalente **sin raíz abajo** (arriba sí puede quedar).
R: Caso 1: una sola raíz abajo :: se multiplican numerador y denominador por esa misma raíz, así abajo queda \(\left(\sqrt{a}\right)^2 = a\).
R: Caso 2: abajo hay una suma o resta con raíz :: se multiplican numerador y denominador por el **conjugado** del denominador (el mismo binomio cambiando el signo del medio). Se forma una diferencia de cuadrados, \((a + b)(a - b) = a^2 - b^2\), que elimina la raíz.
E: Caso 1: \(\frac{6}{\sqrt{3}}\)
P: Multiplicamos arriba y abajo por \(\sqrt{3}\): \(\frac{6\cdot\sqrt{3}}{\sqrt{3}\cdot\sqrt{3}} = \frac{6\sqrt{3}}{3}\)
P: Simplificamos: \(\frac{6}{3} = 2\)
A: \(2\sqrt{3}\)
E: Caso 2: \(\frac{10}{\sqrt{7} - \sqrt{2}}\)
P: Multiplicamos por el conjugado \(\left(\sqrt{7} + \sqrt{2}\right)\): \(\frac{10\left(\sqrt{7} + \sqrt{2}\right)}{\left(\sqrt{7} - \sqrt{2}\right)\left(\sqrt{7} + \sqrt{2}\right)}\)
P: Abajo, diferencia de cuadrados: \(\left(\sqrt{7}\right)^2 - \left(\sqrt{2}\right)^2 = 7 - 2 = 5\)
P: \(\frac{10\left(\sqrt{7} + \sqrt{2}\right)}{5} = 2\left(\sqrt{7} + \sqrt{2}\right)\)
A: \(2\sqrt{7} + 2\sqrt{2}\)
X: Racionalicen cada denominador.
I: \(\frac{8}{\sqrt{2}}\) || \(\frac{8\sqrt{2}}{2} = 4\sqrt{2}\)
I: \(\frac{15}{\sqrt{5}}\) || \(\frac{15\sqrt{5}}{5} = 3\sqrt{5}\)
I: \(\frac{12}{\sqrt{6} - 2}\) || Conjugado \(\sqrt{6} + 2\): \(\frac{12\left(\sqrt{6} + 2\right)}{6 - 4} = 6\left(\sqrt{6} + 2\right) = 6\sqrt{6} + 12\)
I: \(\frac{6}{3 - \sqrt{3}}\) || Conjugado \(3 + \sqrt{3}\): \(\frac{6\left(3 + \sqrt{3}\right)}{9 - 3} = 3 + \sqrt{3}\)
## Cuadrado de un binomio con radicales
T: Se usa la fórmula que ya conocés: \((a \pm b)^2 = a^2 \pm 2ab + b^2\) (cuadrado del primero, más o menos el doble producto, más el cuadrado del segundo). Cuando \(b\) es una raíz, \(b^2\) elimina la raíz, pero \(2ab\) la conserva.
E: \(\left(3 - \sqrt{5}\right)^2\)
P: \(3^2 - 2\cdot 3\cdot\sqrt{5} + \left(\sqrt{5}\right)^2\)
P: \(9 - 6\sqrt{5} + 5\)
P: Sumamos los términos sin raíz: \(9 + 5 = 14\). El término con raíz queda igual.
A: \(14 - 6\sqrt{5}\)
X: Resuelvan.
I: \(\left(2 + \sqrt{3}\right)^2\) || \(4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}\)
I: \(\left(5 - \sqrt{2}\right)^2\) || \(25 - 10\sqrt{2} + 2 = 27 - 10\sqrt{2}\)
## Práctica combinada (como en la evaluación)
T: En la evaluación aparecen ejercicios que combinan varias técnicas en una sola expresión: cuadrado de un binomio, cociente de raíces de distinto índice, y un producto o una racionalización. La estrategia es resolver cada **bloque** por separado y al final sumar o restar los resultados (con los radicales simplificados al máximo).
E: \(\left(4 - \sqrt{3}\right)^2 + \left(\sqrt{12}\cdot\sqrt[3]{64}\right) \div \sqrt[6]{4096} - \sqrt{3}\left(\sqrt{3} - 5\right)\)
P: **Bloque 1**, cuadrado de un binomio: \(\left(4 - \sqrt{3}\right)^2 = 16 - 8\sqrt{3} + 3 = 19 - 8\sqrt{3}\)
P: **Bloque 2**: \(\sqrt{12} = 2\sqrt{3}\), \(\sqrt[3]{64} = 4\) (porque \(4^3 = 64\)), \(\sqrt[6]{4096} = 4\) (porque \(4^6 = 4096\)). Queda \(\left(2\sqrt{3}\cdot 4\right) \div 4 = 2\sqrt{3}\)
P: **Bloque 3**, distributiva: \(\sqrt{3}\left(\sqrt{3} - 5\right) = 3 - 5\sqrt{3}\)
P: Juntamos: \(19 - 8\sqrt{3} + 2\sqrt{3} - \left(3 - 5\sqrt{3}\right) = 19 - 8\sqrt{3} + 2\sqrt{3} - 3 + 5\sqrt{3}\)
P: Agrupamos: \((19 - 3) + (-8 + 2 + 5)\sqrt{3}\)
A: \(16 - \sqrt{3}\)
X: Resuelvan y simplifiquen completamente (mostrando todos los procedimientos).
I: \(\left(6 - \sqrt{2}\right)^2 + \left(\sqrt{8}\cdot\sqrt[3]{27}\right) \div \sqrt[6]{64} - \sqrt{2}\left(\sqrt{2} - 7\right)\) || \(\left(38 - 12\sqrt{2}\right) + \left(2\sqrt{2}\cdot 3\right) \div 2 - \left(2 - 7\sqrt{2}\right) = 38 - 12\sqrt{2} + 3\sqrt{2} - 2 + 7\sqrt{2} = 36 - 2\sqrt{2}\)
I: \(\left(5 + \sqrt{3}\right)^2 + \left(\sqrt{75}\cdot\sqrt[3]{8}\right) \div \sqrt[6]{64} - \sqrt{3}\left(\sqrt{3} + 4\right)\) || \(\left(28 + 10\sqrt{3}\right) + \left(5\sqrt{3}\cdot 2\right) \div 2 - \left(3 + 4\sqrt{3}\right) = 28 + 10\sqrt{3} + 5\sqrt{3} - 3 - 4\sqrt{3} = 25 + 11\sqrt{3}\)
I: \(\left(3 + \sqrt{2}\right)^2 + \left(\sqrt{50}\cdot\sqrt[3]{27}\right) \div \sqrt[6]{729} - \frac{10\sqrt{2}}{\sqrt{8} - \sqrt{2}}\) || \(\left(11 + 6\sqrt{2}\right) + \left(5\sqrt{2}\cdot 3\right) \div 3 - \frac{10\sqrt{2}}{2\sqrt{2} - \sqrt{2}} = 11 + 6\sqrt{2} + 5\sqrt{2} - \frac{10\sqrt{2}}{\sqrt{2}} = 11 + 11\sqrt{2} - 10 = 1 + 11\sqrt{2}\)

# c1 | Números complejos | Complejos I: módulo, conjugado y forma polar
> Para repasar y practicar **Números complejos I**: forma binómica, plano de Gauss, módulo, conjugado y forma polar o trigonométrica (con el pasaje en los dos sentidos). Cada tema tiene la teoría explicada, un ejemplo resuelto paso a paso y ejercicios con sus soluciones.
## La forma binómica y el plano de Gauss
T: La ecuación \(x^2 = -1\) no tiene solución en los números reales (ningún real al cuadrado da negativo). Para poder resolverla se define la **unidad imaginaria**: \(i = \sqrt{-1}\), entonces \(i^2 = -1\).
T: Todo número complejo se puede escribir en **forma binómica**: \(z = a + bi\)
R: \(a\) :: es la **parte real**: \(\text{Re}(z) = a\).
R: \(b\) :: es la **parte imaginaria**: \(\text{Im}(z) = b\) (es el número que acompaña a la \(i\), sin la \(i\)).
T: El conjunto de los complejos se llama ℂ. Cuando \(b = 0\), \(z = a\) es un número real: por eso \(\mathbb{R} \subset \mathbb{C}\). La unidad imaginaria se escribe siempre con **i minúscula**.
T: **Plano de Gauss:** el eje horizontal es el de la parte real y el vertical el de la parte imaginaria. El número \(z = a + bi\) se representa con el punto \((a;\ b)\), o con la flecha que va desde el origen hasta ese punto. Si \(a = 0\), queda sobre el eje imaginario; si \(b = 0\), sobre el eje real.
E: Ubicar 4 complejos en el plano de Gauss
P: \(z_1 = 5 + 4i\): punto \((5;\ 4)\), en el 1.er cuadrante (\(a > 0\), \(b > 0\)).
P: \(z_2 = -3 + 2i\): punto \((-3;\ 2)\), en el 2.º cuadrante (\(a < 0\), \(b > 0\)).
P: \(z_3 = -4 - 5i\): punto \((-4;\ -5)\), en el 3.er cuadrante (\(a < 0\), \(b < 0\)).
P: \(z_4 = 6 - 3i\): punto \((6;\ -3)\), en el 4.º cuadrante (\(a > 0\), \(b < 0\)).
G: x -6..7 y -6..5 ejes Re,Im | 1:sg 0,0,5,4 | 1:pt 5,4 z₁ | 2:sg 0,0,-3,2 | 2:pt -3,2 z₂ | 3:sg 0,0,-4,-5 | 3:pt -4,-5 z₃ | 4:sg 0,0,6,-3 | 4:pt 6,-3 z₄
A: Cada complejo queda en un cuadrante distinto.
X: Indiquen parte real, parte imaginaria y cuadrante (o eje) de cada complejo, y represéntenlos en un plano de Gauss.
I: \(z = 7 + 2i\) || Re = 7, Im = 2, 1.er cuadrante.
I: \(z = -5 + 6i\) || Re = −5, Im = 6, 2.º cuadrante.
I: \(z = -2 - 4i\) || Re = −2, Im = −4, 3.er cuadrante.
I: \(z = 3 - 9i\) || Re = 3, Im = −9, 4.º cuadrante.
I: \(z = -8\) (¿en qué eje queda? ¿por qué?) || Re = −8, Im = 0: queda sobre el **eje real**, porque no tiene parte imaginaria.
I: \(z = 9 + 4i\) || Re = 9, Im = 4, 1.er cuadrante.
I: \(z = -7 + 3i\) || Re = −7, Im = 3, 2.º cuadrante.
I: \(z = -6 - 2i\) || Re = −6, Im = −2, 3.er cuadrante.
I: \(z = 8 - 5i\) || Re = 8, Im = −5, 4.º cuadrante.
I: \(z = 4i\) || Re = 0, Im = 4: sobre el **eje imaginario**.
I: \(z = -3i\) || Re = 0, Im = −3: sobre el **eje imaginario**.
I: \(z = -10 + 7i\) || Re = −10, Im = 7, 2.º cuadrante.
I: \(z = -1 - 9i\) || Re = −1, Im = −9, 3.er cuadrante.
I: \(z = 6 - i\) || Re = 6, Im = −1, 4.º cuadrante.
I: \(z = 2 + 8i\) || Re = 2, Im = 8, 1.er cuadrante.
## Módulo de un número complejo
T: El **módulo** de \(z = a + bi\) se escribe \(\rho\) (rho) o \(|z|\), y se calcula con el teorema de Pitágoras (en el plano de Gauss, \(a\) y \(b\) son los catetos):
R: Módulo :: \(\rho = |z| = \sqrt{a^2 + b^2}\)
T: El módulo es la **distancia** del punto al origen \((0;\ 0)\). Por eso siempre es un número positivo (o cero solo cuando \(z = 0\)).
T: De acá en adelante trabajamos con el mismo número, \(z = 8 + 6i\), para ver cómo se relacionan el módulo, el conjugado y la forma polar.
E: Módulo de \(z = 8 + 6i\)
P: \(\rho = \sqrt{8^2 + 6^2} = \sqrt{64 + 36}\)
P: \(\rho = \sqrt{100} = 10\)
G: x -2..10 y -2..8 ejes Re,Im | 1:pt 8,6 z | 1:sg 0,0,8,0 | 1:sg 8,0,8,6 | 2:sg 0,0,8,6 | 2:pt 4,3 ρ = 10
A: \(\rho = 10\): el punto \((8;\ 6)\) está a 10 unidades del origen.
## Conjugado de un número complejo
T: El **conjugado** de \(z = a + bi\) se escribe \(\bar{z}\) y se obtiene **cambiando el signo de la parte imaginaria**: si \(z = a + bi\), entonces \(\bar{z} = a - bi\).
T: En el plano de Gauss, \(z\) y \(\bar{z}\) son simétricos respecto del eje real: tienen el mismo módulo. Además, \(z\cdot\bar{z}\) siempre da un número real, igual a \(\rho^2\).
E: Conjugado de \(z = 8 + 6i\)
P: Cambiamos el signo de la parte imaginaria: \(\bar{z} = 8 - 6i\)
P: Verificación: \(z\cdot\bar{z} = (8 + 6i)(8 - 6i) = 8^2 - (6i)^2 = 64 - 36i^2 = 64 + 36 = 100 = \rho^2\)
G: x -2..10 y -7..7 ejes Re,Im | 1:pt 8,6 z | 1:sg 0,0,8,6 | 1:pt 8,-6 z̄ | 1:sg 0,0,8,-6 | 2:sg 8,6,8,-6
A: \(\bar{z} = 8 - 6i\)
## Forma polar o trigonométrica
T: Un complejo también se puede escribir con su módulo \(\rho\) y su **argumento** \(\varphi\) (fi): el ángulo que forma la flecha con el semieje real positivo, medido en sentido antihorario.
R: Forma polar :: \(z = \rho\,(\cos\varphi + i\cdot\text{sen}\,\varphi)\)
T: Para hallar \(\varphi\) se usa la tangente (cateto opuesto sobre cateto adyacente), pero **hay que mirar el cuadrante**, porque la calculadora da directamente solo ángulos del 1.er y 4.º cuadrante:
TB: Cuadrante|Signos|Cómo hallar \(\varphi\) ;; 1.º|\(a > 0,\ b > 0\)|\(\varphi = \text{arctg}\,\frac{b}{a}\) ;; 2.º|\(a < 0,\ b > 0\)|\(\varphi = 180^\circ - \text{arctg}\,\frac{b}{|a|}\) ;; 3.º|\(a < 0,\ b < 0\)|\(\varphi = 180^\circ + \text{arctg}\,\frac{|b|}{|a|}\) ;; 4.º|\(a > 0,\ b < 0\)|\(\varphi = 360^\circ - \text{arctg}\,\frac{|b|}{a}\)
T: La calculadora suele dar el ángulo con decimales: los decimales de grado se pasan a minutos multiplicándolos por 60. Por ejemplo, \(36,87^\circ\): \(0,87\cdot 60 \approx 52'\), queda \(36^\circ 52'\).
E: Forma polar de \(z = 8 + 6i\)
P: Ya sabemos que \(\rho = 10\).
P: \(a = 8 > 0\) y \(b = 6 > 0\): está en el **1.er cuadrante**.
P: \(\varphi = \text{arctg}\,\frac{6}{8} = \text{arctg}\,\frac{3}{4} \approx 36^\circ 52'\)
A: \(z = 10\,(\cos 36^\circ 52' + i\cdot\text{sen}\,36^\circ 52')\)
E: Para no olvidarse del cuadrante: \(z = -9 + 40i\)
P: \(\rho = \sqrt{9^2 + 40^2} = \sqrt{81 + 1600} = \sqrt{1681} = 41\)
P: \(a < 0\) y \(b > 0\): está en el **2.º cuadrante**.
P: \(\varphi = 180^\circ - \text{arctg}\,\frac{40}{9} \approx 180^\circ - 77^\circ 19' = 102^\circ 41'\) (no es simplemente \(\text{arctg}\,\frac{40}{9}\), que daría un ángulo del 1.er cuadrante).
A: \(z = 41\,(\cos 102^\circ 41' + i\cdot\text{sen}\,102^\circ 41')\)
X: Para cada complejo, calculen su módulo, su conjugado y su forma polar.
I: \(7 + 24i\) || \(\rho = 25\), \(\bar{z} = 7 - 24i\), \(25\,(\cos 73^\circ 44' + i\cdot\text{sen}\,73^\circ 44')\)
I: \(20 + 21i\) || \(\rho = 29\), \(\bar{z} = 20 - 21i\), \(29\,(\cos 46^\circ 24' + i\cdot\text{sen}\,46^\circ 24')\)
I: \(15 - 8i\) || \(\rho = 17\), \(\bar{z} = 15 + 8i\), 4.º cuadrante: \(17\,(\cos 331^\circ 56' + i\cdot\text{sen}\,331^\circ 56')\)
I: \(12 + 5i\) || \(\rho = 13\), \(\bar{z} = 12 - 5i\), \(13\,(\cos 22^\circ 37' + i\cdot\text{sen}\,22^\circ 37')\)
I: \(35 + 12i\) || \(\rho = 37\), \(\bar{z} = 35 - 12i\), \(37\,(\cos 18^\circ 55' + i\cdot\text{sen}\,18^\circ 55')\)
I: \(-11 - 60i\) || \(\rho = 61\), \(\bar{z} = -11 + 60i\), 3.er cuadrante: \(61\,(\cos 259^\circ 37' + i\cdot\text{sen}\,259^\circ 37')\)
I: \(45 - 28i\) || \(\rho = 53\), \(\bar{z} = 45 + 28i\), 4.º cuadrante: \(53\,(\cos 328^\circ 7' + i\cdot\text{sen}\,328^\circ 7')\)
I: \(-39 + 80i\) || \(\rho = 89\), \(\bar{z} = -39 - 80i\), 2.º cuadrante: \(89\,(\cos 115^\circ 59' + i\cdot\text{sen}\,115^\circ 59')\)
I: \(72 - 65i\) || \(\rho = 97\), \(\bar{z} = 72 + 65i\), 4.º cuadrante: \(97\,(\cos 317^\circ 55' + i\cdot\text{sen}\,317^\circ 55')\)
## De forma polar a forma binómica
T: Para pasar de \(z = \rho\,(\cos\varphi + i\cdot\text{sen}\,\varphi)\) a forma binómica alcanza con calcular:
R: Parte real :: \(\text{Re}(z) = \rho\cdot\cos\varphi\)
R: Parte imaginaria :: \(\text{Im}(z) = \rho\cdot\text{sen}\,\varphi\)
T: Cuando \(\varphi\) es un ángulo notable, el coseno y el seno tienen valores exactos que conviene tener a mano:
TB: \(\varphi\)|\(\cos\varphi\)|\(\text{sen}\,\varphi\) ;; \(0^\circ\)|\(1\)|\(0\) ;; \(30^\circ\)|\(\frac{\sqrt{3}}{2}\)|\(\frac{1}{2}\) ;; \(45^\circ\)|\(\frac{\sqrt{2}}{2}\)|\(\frac{\sqrt{2}}{2}\) ;; \(60^\circ\)|\(\frac{1}{2}\)|\(\frac{\sqrt{3}}{2}\) ;; \(90^\circ\)|\(0\)|\(1\) ;; \(120^\circ\)|\(-\frac{1}{2}\)|\(\frac{\sqrt{3}}{2}\) ;; \(135^\circ\)|\(-\frac{\sqrt{2}}{2}\)|\(\frac{\sqrt{2}}{2}\) ;; \(150^\circ\)|\(-\frac{\sqrt{3}}{2}\)|\(\frac{1}{2}\) ;; \(180^\circ\)|\(-1\)|\(0\) ;; \(210^\circ\)|\(-\frac{\sqrt{3}}{2}\)|\(-\frac{1}{2}\) ;; \(225^\circ\)|\(-\frac{\sqrt{2}}{2}\)|\(-\frac{\sqrt{2}}{2}\) ;; \(240^\circ\)|\(-\frac{1}{2}\)|\(-\frac{\sqrt{3}}{2}\) ;; \(270^\circ\)|\(0\)|\(-1\) ;; \(300^\circ\)|\(\frac{1}{2}\)|\(-\frac{\sqrt{3}}{2}\) ;; \(315^\circ\)|\(\frac{\sqrt{2}}{2}\)|\(-\frac{\sqrt{2}}{2}\) ;; \(330^\circ\)|\(\frac{\sqrt{3}}{2}\)|\(-\frac{1}{2}\) ;; \(360^\circ\)|\(1\)|\(0\)
E: Pasar \(z = 8\,(\cos 300^\circ + i\cdot\text{sen}\,300^\circ)\) a forma binómica
P: De la tabla: \(\cos 300^\circ = \frac{1}{2}\) y \(\text{sen}\,300^\circ = -\frac{\sqrt{3}}{2}\)
P: \(\text{Re}(z) = 8\cdot\frac{1}{2} = 4\)
P: \(\text{Im}(z) = 8\cdot\left(-\frac{\sqrt{3}}{2}\right) = -4\sqrt{3}\)
A: \(z = 4 - 4\sqrt{3}\,i\) (aproximadamente \(4 - 6,93i\))
X: Pasen cada complejo de forma polar a forma binómica.
I: \(z = 12\,(\cos 135^\circ + i\cdot\text{sen}\,135^\circ)\) || \(-6\sqrt{2} + 6\sqrt{2}\,i\) (aprox. \(-8,49 + 8,49i\))
I: \(z = 10\,(\cos 225^\circ + i\cdot\text{sen}\,225^\circ)\) || \(-5\sqrt{2} - 5\sqrt{2}\,i\) (aprox. \(-7,07 - 7,07i\))
I: \(z = 6\,(\cos 30^\circ + i\cdot\text{sen}\,30^\circ)\) || \(3\sqrt{3} + 3i\) (aprox. \(5,20 + 3i\))
I: \(z = 9\,(\cos 150^\circ + i\cdot\text{sen}\,150^\circ)\) || \(-\frac{9\sqrt{3}}{2} + \frac{9}{2}\,i\) (aprox. \(-7,79 + 4,5i\))
I: \(z = 14\,(\cos 210^\circ + i\cdot\text{sen}\,210^\circ)\) || \(-7\sqrt{3} - 7i\) (aprox. \(-12,12 - 7i\))
I: \(z = 4\,(\cos 315^\circ + i\cdot\text{sen}\,315^\circ)\) || \(2\sqrt{2} - 2\sqrt{2}\,i\) (aprox. \(2,83 - 2,83i\))

# c2 | Números complejos | Complejos II: potencias de i y operaciones
> Para repasar y practicar **Números complejos II**: potencias de la unidad imaginaria, suma, resta, multiplicación y división en forma binómica, y cálculos combinados con potencias de \(i\). Cada tema tiene la teoría explicada, un ejemplo resuelto paso a paso y ejercicios con sus soluciones.
## Potencias de la unidad imaginaria
T: Como \(i = \sqrt{-1}\), entonces \(i^2 = -1\). A partir de ahí, las potencias de \(i\) se repiten siempre en el mismo orden, en un **ciclo de 4**:
TB: \(i^1\)|\(i^2\)|\(i^3\)|\(i^4\)|\(i^5\)|\(i^6\)|\(i^7\)|\(i^8\) ;; \(i\)|\(-1\)|\(-i\)|\(1\)|\(i\)|\(-1\)|\(-i\)|\(1\)
T: Para reducir \(i^n\) con \(n\) grande alcanza con **dividir \(n\) por 4 y mirar el resto**:
TB: Resto de \(n \div 4\)|0|1|2|3 ;; \(i^n\) es igual a|\(1\)|\(i\)|\(-1\)|\(-i\)
E: Reducir \(i^{15}\), \(i^{26}\) e \(i^{40}\)
P: \(15 \div 4 = 3\) y sobra **3**: \(i^{15} = -i\)
P: \(26 \div 4 = 6\) y sobra **2**: \(i^{26} = -1\)
P: \(40 \div 4 = 10\) y sobra **0**: \(i^{40} = 1\)
A: \(i^{15} = -i\) · \(i^{26} = -1\) · \(i^{40} = 1\)
X: Reduzcan cada potencia de \(i\).
I: \(i^{23}\) || Resto 3: \(-i\)
I: \(i^{18}\) || Resto 2: \(-1\)
I: \(i^{100}\) || Resto 0: \(1\)
I: \(i^{37}\) || Resto 1: \(i\)
I: \(i^{11}\) || Resto 3: \(-i\)
I: \(i^{29}\) || Resto 1: \(i\)
I: \(i^{44}\) || Resto 0: \(1\)
I: \(i^{62}\) || Resto 2: \(-1\)
I: \(i^{84}\) || Resto 0: \(1\)
I: \(i^{91}\) || Resto 3: \(-i\)
I: \(i^{106}\) || Resto 2: \(-1\)
I: \(i^{117}\) || Resto 1: \(i\)
## Suma y resta de números complejos
T: Se opera la parte real con la parte real y la parte imaginaria con la parte imaginaria (como términos semejantes):
R: Suma y resta :: \((a + bi) \pm (c + di) = (a \pm c) + (b \pm d)\,i\)
E: Dados \(z_1 = 5 + 3i\) y \(z_2 = -2 + 7i\), calcular \(z_1 + z_2\) y \(z_1 - z_2\)
P: \(z_1 + z_2 = (5 - 2) + (3 + 7)\,i = 3 + 10i\)
P: \(z_1 - z_2 = (5 - (-2)) + (3 - 7)\,i = 7 - 4i\)
A: \(z_1 + z_2 = 3 + 10i\) · \(z_1 - z_2 = 7 - 4i\)
X: Calculen la suma y la resta en cada caso.
I: \(z_3 = -4 + 6i\), \(z_4 = 3 - 8i\): \(z_3 + z_4\) || \(-1 - 2i\)
I: \(z_3 = -4 + 6i\), \(z_4 = 3 - 8i\): \(z_3 - z_4\) || \(-7 + 14i\)
I: \(z_5 = 7 + 2i\), \(z_6 = -5 + 9i\): \(z_5 + z_6\) || \(2 + 11i\)
I: \(z_5 = 7 + 2i\), \(z_6 = -5 + 9i\): \(z_5 - z_6\) || \(12 - 7i\)
I: \(z_7 = -6 - 3i\), \(z_8 = 8 - 4i\): \(z_7 + z_8\) || \(2 - 7i\)
I: \(z_7 = -6 - 3i\), \(z_8 = 8 - 4i\): \(z_7 - z_8\) || \(-14 + i\)
## Multiplicación de números complejos
T: Se aplica la **propiedad distributiva** (como al multiplicar dos binomios) y después se reemplaza \(i^2\) por \(-1\).
E: \((2 + 3i)\cdot(-1 + 4i)\)
P: Distributiva: \(2\cdot(-1) + 2\cdot 4i + 3i\cdot(-1) + 3i\cdot 4i\)
P: \(-2 + 8i - 3i + 12i^2\)
P: Reemplazamos \(i^2 = -1\): \(-2 + 5i + 12\cdot(-1) = -2 - 12 + 5i\)
A: \(-14 + 5i\)
X: Resuelvan los productos.
I: \((5 - 2i)\cdot(-3 + i)\) || \(-15 + 5i + 6i - 2i^2 = -15 + 11i + 2 = -13 + 11i\)
I: \((1 + 6i)\cdot(4 - i)\) || \(4 - i + 24i - 6i^2 = 4 + 23i + 6 = 10 + 23i\)
I: \((3 + 5i)\cdot(2 - 3i)\) || \(6 - 9i + 10i - 15i^2 = 6 + i + 15 = 21 + i\)
I: \((-4 + 2i)\cdot(3 + 7i)\) || \(-12 - 28i + 6i + 14i^2 = -12 - 22i - 14 = -26 - 22i\)
I: \((6 - i)\cdot(-2 + 5i)\) || \(-12 + 30i + 2i - 5i^2 = -12 + 32i + 5 = -7 + 32i\)
I: \((4 + 3i)\cdot(-5 - 2i)\) || \(-20 - 8i - 15i - 6i^2 = -20 - 23i + 6 = -14 - 23i\)
## División de números complejos
T: No se puede dejar la \(i\) en el denominador. Por eso se multiplican numerador y denominador por el **conjugado del denominador**: abajo queda un número real. La división se escribe siempre con **raya fraccionaria**, nunca con el signo \(\div\):
R: División :: \(\frac{a + bi}{c + di} = \frac{(a + bi)\cdot(c - di)}{(c + di)\cdot(c - di)}\)
E: \(\frac{1 + 5i}{1 + i}\)
P: Multiplicamos arriba y abajo por el conjugado del denominador, \(1 - i\): \(\frac{(1 + 5i)(1 - i)}{(1 + i)(1 - i)}\)
P: Numerador: \((1 + 5i)(1 - i) = 1 - i + 5i - 5i^2 = 1 + 4i + 5 = 6 + 4i\)
P: Denominador: \((1 + i)(1 - i) = 1^2 - i^2 = 1 + 1 = 2\)
P: \(\frac{6 + 4i}{2} = \frac{6}{2} + \frac{4}{2}\,i\)
A: \(3 + 2i\)
X: Resuelvan las divisiones (con raya fraccionaria).
I: \(\frac{5 + i}{1 + i}\) || Por \(1 - i\): \(\frac{5 - 5i + i - i^2}{1 + 1} = \frac{6 - 4i}{2} = 3 - 2i\)
I: \(\frac{-5 + i}{1 - i}\) || Por \(1 + i\): \(\frac{-5 - 5i + i + i^2}{1 + 1} = \frac{-6 - 4i}{2} = -3 - 2i\)
I: \(\frac{-9 + 7i}{1 + 2i}\) || Por \(1 - 2i\): \(\frac{-9 + 18i + 7i - 14i^2}{1 + 4} = \frac{5 + 25i}{5} = 1 + 5i\)
I: \(\frac{-9 + 8i}{2 + i}\) || Por \(2 - i\): \(\frac{-18 + 9i + 16i - 8i^2}{4 + 1} = \frac{-10 + 25i}{5} = -2 + 5i\)
I: \(\frac{-9 - 7i}{1 - 2i}\) || Por \(1 + 2i\): \(\frac{-9 - 18i - 7i - 14i^2}{1 + 4} = \frac{5 - 25i}{5} = 1 - 5i\)
I: \(\frac{-7 + i}{3 + i}\) || Por \(3 - i\): \(\frac{-21 + 7i + 3i - i^2}{9 + 1} = \frac{-20 + 10i}{10} = -2 + i\)
## Cálculos combinados con potencias de i
R: 1 :: Reducir primero **todas las potencias de \(i\)** con la regla del resto.
R: 2 :: Resolver la operación indicada (suma, resta, producto o cociente), usando el conjugado y la raya fraccionaria cuando haya que dividir.
E: \(\frac{1 + 5i}{2i^8 - 3i^9}\)
P: Reducimos las potencias: \(8 \div 4\) da resto 0, \(i^8 = 1\) · \(9 \div 4\) da resto 1, \(i^9 = i\)
P: Denominador: \(2\cdot 1 - 3\cdot i = 2 - 3i\)
P: Multiplicamos por el conjugado \(2 + 3i\): \(\frac{(1 + 5i)(2 + 3i)}{(2 - 3i)(2 + 3i)} = \frac{2 + 3i + 10i + 15i^2}{2^2 + 3^2}\)
P: \(\frac{2 + 13i - 15}{4 + 9} = \frac{-13 + 13i}{13}\)
A: \(-1 + i\)
X: Resuelvan reduciendo primero las potencias de \(i\) (con raya fraccionaria).
I: \(\frac{5 - i}{3i^{12} + 2i^{13}}\) || \(i^{12} = 1\), \(i^{13} = i\). Denominador \(3 + 2i\). Por \(3 - 2i\): \(\frac{13 - 13i}{13} = 1 - i\)
I: \(\frac{-5 + i}{-2i^{16} + 3i^{17}}\) || \(i^{16} = 1\), \(i^{17} = i\). Denominador \(-2 + 3i\). Por \(-2 - 3i\): \(\frac{13 + 13i}{13} = 1 + i\)
I: \(\frac{-9 + 7i}{i^{20} + 2i^{21}}\) || \(i^{20} = 1\), \(i^{21} = i\). Denominador \(1 + 2i\). Resultado \(1 + 5i\)
I: \(\frac{-9 + 8i}{2i^{24} + i^{25}}\) || \(i^{24} = 1\), \(i^{25} = i\). Denominador \(2 + i\). Resultado \(-2 + 5i\)
I: \(\frac{-9 - 7i}{i^{28} - 2i^{29}}\) || \(i^{28} = 1\), \(i^{29} = i\). Denominador \(1 - 2i\). Resultado \(1 - 5i\)
I: \(\frac{-7 + i}{3i^{32} + i^{33}}\) || \(i^{32} = 1\), \(i^{33} = i\). Denominador \(3 + i\). Resultado \(-2 + i\)

# pol | Unidad 3 | Función polinómica
> Para aprender el procedimiento completo para **analizar y graficar una función polinómica** a partir de su fórmula: el Teorema de Bolzano, la factorización completa con la Regla de Ruffini, el cuadro de análisis de signos, los conjuntos de positividad y negatividad, la ordenada al origen y, con todo eso, el gráfico. Cada tema tiene la teoría, un ejemplo resuelto paso a paso y ejercicios con sus soluciones.
## Raíces y multiplicidad
T: Un número \(r\) es **raíz** de \(f(x)\) si \(f(r) = 0\). Cuando \(f(x)\) está factorizada, cada raíz aparece como un factor \((x - r)\) elevado a un exponente: ese exponente es el **orden o multiplicidad** de la raíz.
R: Multiplicidad impar (1, 3, 5, …) :: el gráfico **corta** al eje \(x\) (cambia de signo). Si la multiplicidad es 3 o más, la curva se "aplana" cerca del cruce, pero cruza igual.
R: Multiplicidad par (2, 4, …) :: el gráfico **rebota** en el eje \(x\), sin cruzarlo (no cambia de signo).
E: \(g(x) = (x + 2)(x - 1)^2(x - 4)^3\)
P: \(-2\) es raíz de orden 1 (impar): **corta**.
P: \(1\) es raíz de orden 2 (par): **rebota**.
P: \(4\) es raíz de orden 3 (impar): **corta** (aplanada).
G: Q 1;-2:1,1:2,4:3 | 1:pt -2,0 | 2:pt 1,0 | 3:rt rebota | 3:cv
A: Corta en \(-2\), rebota en \(1\) y corta (aplanada) en \(4\).
## Teorema de Bolzano
T: Si \(f(x)\) es una función polinómica y en un intervalo \([a;\ b]\) los valores \(f(a)\) y \(f(b)\) tienen **distinto signo**, entonces hay seguro **al menos una raíz** de \(f(x)\) en el intervalo \((a;\ b)\).
T: Sirve para garantizar que hay raíz **sin resolver la ecuación**: alcanza con calcular \(f(a)\) y \(f(b)\) y comparar los signos.
T: Si \(f(a)\) y \(f(b)\) tienen el **mismo signo**, el teorema no garantiza nada: puede no haber raíz, o puede haber (un número par de ellas).
E: \(f(x) = x^3 - 3x^2 - 22x + 24\) en el intervalo \((-2;\ 3)\)
P: \(f(-2) = (-2)^3 - 3\cdot(-2)^2 - 22\cdot(-2) + 24 = -8 - 12 + 44 + 24 = 48\)
P: \(f(3) = 3^3 - 3\cdot 3^2 - 22\cdot 3 + 24 = 27 - 27 - 66 + 24 = -42\)
P: \(f(-2)\) es positivo y \(f(3)\) es negativo: tienen **distinto signo**.
A: El teorema **garantiza** que hay al menos una raíz en \((-2;\ 3)\).
X: Para cada intervalo, verifiquen si cada función tiene o no tiene raíz garantizada (calculen \(f(a)\) y \(f(b)\) y comparen signos).
I: Intervalo \((-2;\ 5)\): \(f(x) = x^3 - 5x^2 - 48x + 108\) || \(f(-2) = 176\), \(f(5) = -132\): distinto signo, **garantiza**.
I: Intervalo \((-2;\ 5)\): \(f(x) = x^2 + 2x - 63\) || \(f(-2) = -63\), \(f(5) = -28\): mismo signo, **no garantiza**.
I: Intervalo \((-2;\ 5)\): \(f(x) = x^3 + 4x^2 - 39x - 126\) || \(f(-2) = -40\), \(f(5) = -96\): mismo signo, **no garantiza**.
I: Intervalo \((-4;\ 1)\): \(f(x) = x^3 + 4x^2 - 37x - 40\) || \(f(-4) = 108\), \(f(1) = -72\): distinto signo, **garantiza**.
I: Intervalo \((-4;\ 1)\): \(f(x) = x^2 + 7x - 30\) || \(f(-4) = -42\), \(f(1) = -22\): mismo signo, **no garantiza**.
I: Intervalo \((-4;\ 1)\): \(f(x) = x^3 - 17x^2 + 84x - 108\) || \(f(-4) = -780\), \(f(1) = -40\): mismo signo, **no garantiza**.
I: Intervalo \((1;\ 6)\): \(f(x) = x^3 - 8x^2 - 9x + 72\) || \(f(1) = 56\), \(f(6) = -54\): distinto signo, **garantiza**.
I: Intervalo \((1;\ 6)\): \(f(x) = x^2 - 5x - 50\) || \(f(1) = -54\), \(f(6) = -44\): mismo signo, **no garantiza**.
I: Intervalo \((1;\ 6)\): \(f(x) = x^3 + 11x^2 + 18x\) || \(f(1) = 30\), \(f(6) = 720\): mismo signo, **no garantiza**.
## Factorización completa con Ruffini
R: 1 :: Ordenar el polinomio en forma completa y ordenada (si falta algún grado, completar con 0).
R: 2 :: Probar como posible raíz un **divisor del término independiente** (positivo o negativo).
R: 3 :: Aplicar la **Regla de Ruffini**: coeficientes arriba, la raíz a la izquierda, bajar el primer coeficiente, multiplicarlo por la raíz y sumarlo al siguiente, y así sucesivamente.
R: 4 :: Si el **resto da 0**, ese número es raíz y el cociente es un polinomio de un grado menos.
R: 5 :: Repetir con el cociente hasta llegar a un polinomio de grado 2.
R: 6 :: Ese último se factoriza con la **fórmula resolvente** (o a simple vista si se puede).
R: 7 :: La función queda como el producto de todos los factores \((x - r)\), cada uno con su multiplicidad.
E: Factorizar \(f(x) = x^4 + 3x^3 - 9x^2 - 23x - 12\)
P: Probamos con \(-4\) (divisor de 12): {ruf:1,3,-9,-23,-12;-4} Resto 0: \(-4\) es raíz. Cociente: \(x^3 - x^2 - 5x - 3\)
P: Probamos con \(-1\) (divisor de 3) en el cociente: {ruf:1,-1,-5,-3;-1} Resto 0: \(-1\) es raíz. Cociente: \(x^2 - 2x - 3\)
P: Con la resolvente, \(x^2 - 2x - 3 = (x - 3)(x + 1)\): aparece otra vez la raíz \(-1\).
P: Raíces: \(-4\) (orden 1, corta), \(-1\) (orden 2, rebota), \(3\) (orden 1, corta).
A: \(f(x) = (x + 4)(x + 1)^2(x - 3)\)
## Cuadro de análisis de signos
R: 1 :: Ordenar las raíces distintas de menor a mayor.
R: 2 :: Armar los intervalos: desde \(-\infty\) hasta la primera raíz, entre cada par de raíces seguidas, y desde la última raíz hasta \(+\infty\).
R: 3 :: En cada intervalo, elegir un **valor de prueba** (cualquier número de ese intervalo).
R: 4 :: Reemplazarlo en la función **factorizada** (es más rápido) y anotar solo el **signo** del resultado.
R: 5 :: Con los signos se arman el **conjunto de positividad** \(C^+\) (donde \(f(x) > 0\)) y el de **negatividad** \(C^-\) (donde \(f(x) < 0\)).
E: Continuación: \(f(x) = (x + 4)(x + 1)^2(x - 3)\), raíces \(-4\), \(-1\) y \(3\)
P: Intervalos: \((-\infty;\ -4)\), \((-4;\ -1)\), \((-1;\ 3)\) y \((3;\ +\infty)\)
P: Elegimos un valor de prueba en cada intervalo y miramos el signo: {tb:Intervalo|\((-\infty;\ -4)\)|\((-4;\ -1)\)|\((-1;\ 3)\)|\((3;\ +\infty)\) ;; Valor de prueba|\(-5\)|\(-3\)|\(0\)|\(4\) ;; Signo de \(f(x)\)|\(+\)|\(-\)|\(-\)|\(+\):tb}
P: \(C^+ = (-\infty;\ -4) \cup (3;\ +\infty)\)
P: \(C^- = (-4;\ -1) \cup (-1;\ 3)\)
A: \(C^+ = (-\infty;\ -4) \cup (3;\ +\infty)\) · \(C^- = (-4;\ -1) \cup (-1;\ 3)\)
## Ordenada al origen y gráfico completo
T: La **ordenada al origen** es \(f(0)\): el punto \((0;\ f(0))\) donde la curva corta al eje \(y\).
R: Grado par :: (con coeficiente principal positivo) las dos puntas van hacia \(+\infty\): la curva "empieza y termina para arriba".
R: Grado impar :: las puntas van en direcciones contrarias (con coeficiente positivo: empieza abajo y termina arriba).
T: **Para graficar:** marcar las raíces indicando si cortan o rebotan, marcar la ordenada al origen, mirar en el cuadro de signos si la curva va por arriba o por abajo del eje en cada tramo, y trazar una curva suave que respete todo eso.
E: Graficar \(f(x) = (x + 4)(x + 1)^2(x - 3)\)
P: Marcamos las raíces: \(-4\) corta, \(-1\) rebota, \(3\) corta.
P: Grado 4 (par) y coeficiente principal positivo: las dos puntas van hacia \(+\infty\).
P: Ordenada al origen: \(f(0) = 4\cdot 1^2\cdot(-3) = -12\). Punto \((0;\ -12)\).
P: Trazamos de izquierda a derecha siguiendo el cuadro de signos: viene de arriba (+), corta en \(-4\), va por abajo (−), rebota en \(-1\) sin cruzar, sigue por abajo pasando por \((0;\ -12)\), corta en \(3\) y sube (+).
G: Q 1;-4:1,-1:2,3:1 | 1:rt rebota | 2:ex | 3:oo -12 (0; −12) | 4:cv
A: Viene de arriba, corta en \(-4\), rebota en \(-1\), pasa por \((0;\ -12)\), corta en \(3\) y sube.
X: Para cada función: factoricen con Ruffini, armen el cuadro de signos, indiquen \(C^+\) y \(C^-\), hallen la ordenada al origen y grafiquen. Después toquen **Ver solución** para comparar.
I: \(f(x) = x^3 - 2x^2 - 11x + 12\) || \(f(x) = (x + 3)(x - 1)(x - 4)\). Ordenada \((0;\ 12)\). \(C^+ = (-3;\ 1) \cup (4;\ +\infty)\) · \(C^- = (-\infty;\ -3) \cup (1;\ 4)\) {plot:Q 1;-3:1,1:1,4:1 | 0:rt rebota | 0:oo 12 (0; 12) | 0:cv}
I: \(f(x) = x^3 + x^2 - 8x - 12\) || \(f(x) = (x + 2)^2(x - 3)\). Ordenada \((0;\ -12)\). \(C^+ = (3;\ +\infty)\) · \(C^- = (-\infty;\ -2) \cup (-2;\ 3)\) {plot:Q 1;-2:2,3:1 | 0:rt rebota | 0:oo -12 (0; −12) | 0:cv}
I: \(f(x) = x^3 + 2x^2 - 8x\) || \(f(x) = (x + 4)\,x\,(x - 2)\). Ordenada \((0;\ 0)\). \(C^+ = (-4;\ 0) \cup (2;\ +\infty)\) · \(C^- = (-\infty;\ -4) \cup (0;\ 2)\) {plot:Q 1;-4:1,0:1,2:1 | 0:rt rebota | 0:cv}
I: \(f(x) = x^4 + 2x^3 - 21x^2 - 22x + 40\) || \(f(x) = (x + 5)(x + 2)(x - 1)(x - 4)\). Ordenada \((0;\ 40)\). \(C^+ = (-\infty;\ -5) \cup (-2;\ 1) \cup (4;\ +\infty)\) · \(C^- = (-5;\ -2) \cup (1;\ 4)\) {plot:Q 1;-5:1,-2:1,1:1,4:1 | 0:rt rebota | 0:oo 40 (0; 40) | 0:cv}
I: \(f(x) = x^4 - x^3 - 12x^2\) || \(f(x) = (x + 3)\,x^2\,(x - 4)\). Ordenada \((0;\ 0)\). \(C^+ = (-\infty;\ -3) \cup (4;\ +\infty)\) · \(C^- = (-3;\ 0) \cup (0;\ 4)\) {plot:Q 1;-3:1,0:2,4:1 | 0:rt rebota | 0:cv}
I: \(f(x) = x^4 - 2x^3 - 11x^2 + 12x + 36\) || \(f(x) = (x + 2)^2(x - 3)^2\). Ordenada \((0;\ 36)\). \(C^+ = (-\infty;\ -2) \cup (-2;\ 3) \cup (3;\ +\infty)\) · \(C^- = \varnothing\) {plot:Q 1;-2:2,3:2 | 0:rt rebota | 0:oo 36 (0; 36) | 0:cv}
I: \(f(x) = x^5 - 2x^4 - 6x^3 + 20x^2 - 19x + 6\) || \(f(x) = (x + 3)(x - 1)^3(x - 2)\). Ordenada \((0;\ 6)\). \(C^+ = (-3;\ 1) \cup (2;\ +\infty)\) · \(C^- = (-\infty;\ -3) \cup (1;\ 2)\) {plot:Q 1;-3:1,1:3,2:1 | 0:rt rebota | 0:oo 6 (0; 6) | 0:cv}
I: \(f(x) = x^5 - x^4 - 24x^3 + 4x^2 + 80x\) || \(f(x) = (x + 4)(x + 2)\,x\,(x - 2)(x - 5)\). Ordenada \((0;\ 0)\). \(C^+ = (-4;\ -2) \cup (0;\ 2) \cup (5;\ +\infty)\) · \(C^- = (-\infty;\ -4) \cup (-2;\ 0) \cup (2;\ 5)\) {plot:Q 1;-4:1,-2:1,0:1,2:1,5:1 | 0:rt rebota | 0:cv}
I: \(f(x) = x^5 + x^4 - 25x^3 - x^2 + 168x - 144\) || \(f(x) = (x + 4)^2(x - 1)(x - 3)^2\). Ordenada \((0;\ -144)\). \(C^+ = (1;\ 3) \cup (3;\ +\infty)\) · \(C^- = (-\infty;\ -4) \cup (-4;\ 1)\) {plot:Q 1;-4:2,1:1,3:2 | 0:rt rebota | 0:oo -144 (0; −144) | 0:cv}

# tha | Unidad 7 | Teorema de Thales
> Para repasar y practicar el **Teorema de Thales** en sus tres configuraciones más usadas: tres rectas paralelas cortadas por dos transversales, transversales que se cruzan entre dos paralelas, y la paralela trazada por las prolongaciones de los lados de un triángulo. En todos los casos, las rectas paralelas cortadas por dos transversales determinan **segmentos proporcionales**.
## Tres rectas paralelas (trapecio)
T: Si tres o más rectas paralelas son cortadas por dos transversales, los segmentos que determinan en una transversal son **proporcionales** a los segmentos correspondientes de la otra.
T: En la figura, las rectas \(ad\), \(be\) y \(cf\) son paralelas. Los puntos \(a\), \(b\), \(c\) están sobre una transversal y \(d\), \(e\), \(f\) sobre la otra. {fig:th1}
R: Proporción :: \(\frac{ab}{bc} = \frac{de}{ef}\)
E: \(df = 15\) · \(de = 9\) · \(ab = x + 4\) · \(bc = x - 1\). Calcular \(x\), \(ab\) y \(bc\).
P: Primero buscamos \(ef\): \(ef = df - de = 15 - 9 = 6\)
P: Planteo: \(\frac{ab}{bc} = \frac{de}{ef}\), entonces \(\frac{x + 4}{x - 1} = \frac{9}{6}\)
P: Multiplicamos cruzado: \(6\cdot(x + 4) = 9\cdot(x - 1)\), o sea \(6x + 24 = 9x - 9\), entonces \(33 = 3x\) y \(x = 11\)
P: Reemplazamos: \(ab = 11 + 4 = 15\) y \(bc = 11 - 1 = 10\)
A: \(x = 11\) · \(ab = 15\) · \(bc = 10\)
X: Calculen \(x\), \(ab\) y \(bc\) (con la misma figura).
I: \(df = 14\) · \(de = 9\) · \(ab = x + 1\) · \(bc = x - 3\) || \(ef = 5\). \(\frac{x + 1}{x - 3} = \frac{9}{5}\), \(5x + 5 = 9x - 27\), \(x = 8\). \(ab = 9\), \(bc = 5\)
I: \(df = 12\) · \(de = 7\) · \(ab = x + 1\) · \(bc = x - 3\) || \(ef = 5\). \(\frac{x + 1}{x - 3} = \frac{7}{5}\), \(5x + 5 = 7x - 21\), \(x = 13\). \(ab = 14\), \(bc = 10\)
I: \(df = 13\) · \(de = 10\) · \(ab = x + 1\) · \(bc = x - 6\) || \(ef = 3\). \(\frac{x + 1}{x - 6} = \frac{10}{3}\), \(3x + 3 = 10x - 60\), \(x = 9\). \(ab = 10\), \(bc = 3\)
## Transversales que se cruzan entre dos paralelas
T: Si dos rectas paralelas \(A\) y \(B\) son cortadas por dos transversales que se cruzan en un punto \(c\) ubicado entre ambas, los segmentos que cada transversal determina a cada lado de \(c\) son proporcionales. {fig:th2}
R: Proporción :: \(\frac{ac}{cd} = \frac{bc}{ce}\)
E: \(cd = 3\) · \(ce = 5\) · \(ac = x + 1\) · \(bc = 2x - 1\). Calcular \(x\), \(ac\) y \(bc\).
P: Planteo: \(\frac{ac}{cd} = \frac{bc}{ce}\), entonces \(\frac{x + 1}{3} = \frac{2x - 1}{5}\)
P: Multiplicamos cruzado: \(5\cdot(x + 1) = 3\cdot(2x - 1)\), o sea \(5x + 5 = 6x - 3\), entonces \(x = 8\)
P: Reemplazamos: \(ac = 8 + 1 = 9\) y \(bc = 2\cdot 8 - 1 = 15\)
A: \(x = 8\) · \(ac = 9\) · \(bc = 15\)
X: Calculen \(x\), \(ac\) y \(bc\) (con la misma figura).
I: \(cd = 4\) · \(ce = 5\) · \(ac = x + 1\) · \(bc = 2x - 4\) || \(\frac{x + 1}{4} = \frac{2x - 4}{5}\), \(5x + 5 = 8x - 16\), \(x = 7\). \(ac = 8\), \(bc = 10\)
I: \(cd = 3\) · \(ce = 4\) · \(ac = x + 1\) · \(bc = 2x - 6\) || \(\frac{x + 1}{3} = \frac{2x - 6}{4}\), \(4x + 4 = 6x - 18\), \(x = 11\). \(ac = 12\), \(bc = 16\)
I: \(cd = 3\) · \(ce = 7\) · \(ac = x + 1\) · \(bc = 2x + 4\) || \(\frac{x + 1}{3} = \frac{2x + 4}{7}\), \(7x + 7 = 6x + 12\), \(x = 5\). \(ac = 6\), \(bc = 14\)
## Paralela por las prolongaciones de un triángulo
T: Si por las prolongaciones de dos lados de un triángulo (más allá de sus vértices) se traza una paralela al tercer lado, también se forman segmentos proporcionales. En la figura, \(mn\) es paralela a \(ab\). {fig:th3}
R: Proporción :: \(\frac{ma}{ac} = \frac{nb}{bc}\)
E: \(ac = 6\) · \(bc = 9\) · \(ma = x + 1\) · \(nb = 2x - 2\). Calcular \(x\), \(ma\) y \(nb\).
P: Planteo: \(\frac{ma}{ac} = \frac{nb}{bc}\), entonces \(\frac{x + 1}{6} = \frac{2x - 2}{9}\)
P: Multiplicamos cruzado: \(9\cdot(x + 1) = 6\cdot(2x - 2)\), o sea \(9x + 9 = 12x - 12\), entonces \(21 = 3x\) y \(x = 7\)
P: Reemplazamos: \(ma = 7 + 1 = 8\) y \(nb = 2\cdot 7 - 2 = 12\)
A: \(x = 7\) · \(ma = 8\) · \(nb = 12\)
X: Calculen \(x\), \(ma\) y \(nb\) (con la misma figura).
I: \(ac = 4\) · \(bc = 5\) · \(ma = x + 1\) · \(nb = 2x - 4\) || \(\frac{x + 1}{4} = \frac{2x - 4}{5}\), \(5x + 5 = 8x - 16\), \(x = 7\). \(ma = 8\), \(nb = 10\)
I: \(ac = 3\) · \(bc = 7\) · \(ma = x + 1\) · \(nb = 2x + 4\) || \(\frac{x + 1}{3} = \frac{2x + 4}{7}\), \(7x + 7 = 6x + 12\), \(x = 5\). \(ma = 6\), \(nb = 14\)
I: \(ac = 4\) · \(bc = 9\) · \(ma = x + 1\) · \(nb = 2x + 3\) || \(\frac{x + 1}{4} = \frac{2x + 3}{9}\), \(9x + 9 = 8x + 12\), \(x = 3\). \(ma = 4\), \(nb = 9\)

# sem | Unidad 7 | Semejanza de triángulos
> Para repasar y practicar la **semejanza de triángulos**: qué significa que dos triángulos sean semejantes, la razón de semejanza y los tres criterios que permiten afirmarlo sin medir todos los lados y ángulos: **AA, LLL y LAL**.
## Triángulos semejantes y razón de semejanza
T: Dos triángulos son **semejantes** cuando tienen sus tres ángulos correspondientes **congruentes** y sus tres lados correspondientes **proporcionales**. Se escribe, por ejemplo, \(pqr \sim xyz\).
T: Si \(pqr \sim xyz\) y \(\hat{p} = \hat{x}\), entonces el lado \(qr\) se corresponde con el lado \(yz\): los lados correspondientes son los que se **oponen a ángulos congruentes**.
T: El número que se obtiene al dividir las medidas de los lados correspondientes se llama **razón de semejanza**.
H: Los tres criterios
R: AA (ángulo-ángulo) :: dos ángulos respectivamente congruentes (el tercero queda determinado, porque los tres suman \(180^\circ\)).
R: LLL (lado-lado-lado) :: los tres lados respectivamente proporcionales.
R: LAL (lado-ángulo-lado) :: dos lados respectivamente proporcionales y el ángulo **comprendido** entre ellos congruente.
T: Si no se cumple ninguno de los tres criterios, los triángulos **no son semejantes**.
## Criterio AA
E: Triángulo \(abc\): \(\hat{a} = 35^\circ\), \(\hat{b} = 80^\circ\) · Triángulo \(def\): \(\hat{d} = 65^\circ\), \(\hat{f} = 80^\circ\)
P: Tercer ángulo de \(abc\): \(180^\circ - 35^\circ - 80^\circ = 65^\circ\)
P: Tercer ángulo de \(def\): \(180^\circ - 65^\circ - 80^\circ = 35^\circ\)
P: \(abc\) tiene \(35^\circ\), \(80^\circ\), \(65^\circ\) y \(def\) tiene \(65^\circ\), \(80^\circ\), \(35^\circ\): los mismos tres ángulos.
A: Sí son semejantes, por criterio AA.
X: ¿Son semejantes? Si lo son, indiquen el criterio.
I: \(abc\): \(\hat{a} = 42^\circ\), \(\hat{b} = 65^\circ\) · \(def\): \(\hat{d} = 73^\circ\), \(\hat{f} = 65^\circ\) || \(\hat{c} = 73^\circ\) y \(\hat{e} = 42^\circ\). Los dos tienen \(42^\circ\), \(65^\circ\), \(73^\circ\): **sí, por AA**.
I: \(abc\): \(\hat{a} = 38^\circ\), \(\hat{b} = 97^\circ\) · \(def\): \(\hat{d} = 45^\circ\), \(\hat{f} = 97^\circ\) || \(\hat{c} = 45^\circ\) y \(\hat{e} = 38^\circ\). Los dos tienen \(38^\circ\), \(97^\circ\), \(45^\circ\): **sí, por AA**.
I: \(abc\): \(\hat{a} = 54^\circ\), \(\hat{b} = 61^\circ\) · \(def\): \(\hat{d} = 65^\circ\), \(\hat{f} = 61^\circ\) || \(\hat{c} = 65^\circ\) y \(\hat{e} = 54^\circ\). Los dos tienen \(54^\circ\), \(61^\circ\), \(65^\circ\): **sí, por AA**.
## Criterio LLL
E: Triángulo \(abc\): \(ab = 7\), \(bc = 9\), \(ca = 11\) · Triángulo \(def\): \(de = 14\), \(ef = 18\), \(fd = 22\)
P: Calculamos las razones: \(\frac{ab}{de} = \frac{7}{14} = \frac{1}{2}\) · \(\frac{bc}{ef} = \frac{9}{18} = \frac{1}{2}\) · \(\frac{ca}{fd} = \frac{11}{22} = \frac{1}{2}\)
P: Las tres razones son iguales.
A: Sí son semejantes, por criterio LLL. Razón de semejanza \(\frac{1}{2}\).
X: ¿Son semejantes? Si lo son, indiquen el criterio y la razón de semejanza.
I: \(abc\): \(ab = 8\), \(bc = 10\), \(ca = 14\) · \(def\): \(de = 12\), \(ef = 15\), \(fd = 21\) || \(\frac{8}{12} = \frac{10}{15} = \frac{14}{21} = \frac{2}{3}\): **sí, por LLL**, razón \(\frac{2}{3}\).
I: \(abc\): \(ab = 6\), \(bc = 9\), \(ca = 12\) · \(def\): \(de = 10\), \(ef = 15\), \(fd = 20\) || \(\frac{6}{10} = \frac{9}{15} = \frac{12}{20} = \frac{3}{5}\): **sí, por LLL**, razón \(\frac{3}{5}\).
I: \(abc\): \(ab = 9\), \(bc = 11\), \(ca = 13\) · \(def\): \(de = 18\), \(ef = 22\), \(fd = 26\) || \(\frac{9}{18} = \frac{11}{22} = \frac{13}{26} = \frac{1}{2}\): **sí, por LLL**, razón \(\frac{1}{2}\).
## Criterio LAL
E: Triángulo \(abc\): \(ab = 6\), \(bc = 8\), \(\hat{b} = 58^\circ\) · Triángulo \(def\): \(de = 15\), \(ef = 20\), \(\hat{e} = 58^\circ\)
P: Razones de los lados que forman el ángulo comprendido: \(\frac{ab}{de} = \frac{6}{15} = \frac{2}{5}\) · \(\frac{bc}{ef} = \frac{8}{20} = \frac{2}{5}\)
P: Las razones son iguales y el ángulo comprendido (\(58^\circ\)) es el mismo.
A: Sí son semejantes, por criterio LAL. Razón de semejanza \(\frac{2}{5}\).
X: ¿Son semejantes? Si lo son, indiquen el criterio y la razón de semejanza.
I: \(abc\): \(ab = 7\), \(bc = 10\), \(\hat{b} = 64^\circ\) · \(def\): \(de = 21\), \(ef = 30\), \(\hat{e} = 64^\circ\) || \(\frac{7}{21} = \frac{10}{30} = \frac{1}{3}\) y el ángulo comprendido es igual: **sí, por LAL**, razón \(\frac{1}{3}\).
I: \(abc\): \(ab = 9\), \(bc = 12\), \(\hat{b} = 40^\circ\) · \(def\): \(de = 15\), \(ef = 20\), \(\hat{e} = 40^\circ\) || \(\frac{9}{15} = \frac{12}{20} = \frac{3}{5}\) y el ángulo comprendido es igual: **sí, por LAL**, razón \(\frac{3}{5}\).
I: \(abc\): \(ab = 8\), \(bc = 14\), \(\hat{b} = 72^\circ\) · \(def\): \(de = 12\), \(ef = 21\), \(\hat{e} = 72^\circ\) || \(\frac{8}{12} = \frac{14}{21} = \frac{2}{3}\) y el ángulo comprendido es igual: **sí, por LAL**, razón \(\frac{2}{3}\).
## Cuándo no son semejantes
E: Triángulo \(abc\): \(ab = 5\), \(bc = 6\), \(ca = 8\) · Triángulo \(def\): \(de = 10\), \(ef = 12\), \(fd = 15\)
P: Razones: \(\frac{ab}{de} = \frac{5}{10} = \frac{1}{2}\) · \(\frac{bc}{ef} = \frac{6}{12} = \frac{1}{2}\) · \(\frac{ca}{fd} = \frac{8}{15}\)
P: \(\frac{8}{15}\) no es igual a \(\frac{1}{2}\): las razones no son todas iguales.
A: No son semejantes.
X: ¿Son semejantes? Justifiquen.
I: \(abc\): \(ab = 6\), \(bc = 7\), \(ca = 9\) · \(def\): \(de = 12\), \(ef = 15\), \(fd = 16\) || Razones \(\frac{1}{2}\), \(\frac{7}{15}\), \(\frac{9}{16}\): no son todas iguales, **no son semejantes**.
I: \(abc\): \(ab = 5\), \(bc = 8\), \(ca = 10\) · \(def\): \(de = 10\), \(ef = 15\), \(fd = 21\) || Razones \(\frac{1}{2}\), \(\frac{8}{15}\), \(\frac{10}{21}\): no son todas iguales, **no son semejantes**.
I: \(abc\): \(ab = 7\), \(bc = 9\), \(ca = 12\) · \(def\): \(de = 14\), \(ef = 19\), \(fd = 24\) || Razones \(\frac{1}{2}\), \(\frac{9}{19}\), \(\frac{1}{2}\): no son todas iguales, **no son semejantes**.
`;
