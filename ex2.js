// Modelos de evaluación de 2.º año (formato explicado en notes.js; # pregunta + T 738:2,3,6|... = cuadro de divisibilidad)
window.EX2=String.raw`
% m1 | Modelo 1
@ Números naturales
? ¿Cuáles son el D.C.M. y el M.C.M. de 20 y 32?
+ D.C.M. 4 y M.C.M. 160
- D.C.M. 2 y M.C.M. 160
- D.C.M. 4 y M.C.M. 640
- D.C.M. 8 y M.C.M. 80
= \(20 = 2^2\cdot 5\) y \(32 = 2^5\). D.C.M.: \(2^2 = 4\). M.C.M.: \(2^5\cdot 5 = 160\).
# Marcá si cada número es divisible por 2, 3, 5, 6 y/o 10.
T 738:2,3,6|415:5|960:2,3,5,6,10
= 738 es par y sus cifras suman 18; 415 termina en 5 y sus cifras suman 10; 960 termina en 0 y sus cifras suman 15.
? ¿El número 4251 es divisible por 2? ¿Y por 3? Elegí la respuesta bien justificada.
+ No es divisible por 2 porque termina en 1 (no es par), y sí es divisible por 3 porque sus cifras suman 12, que es múltiplo de 3.
- Es divisible por 2 y por 3 porque sus cifras suman 12.
- No es divisible por 2 ni por 3 porque termina en 1.
- Es divisible por 2 porque tiene cuatro cifras, y no por 3 porque termina en 1.
= Criterio del 2: termina en 0, 2, 4, 6 u 8. Criterio del 3: \(4 + 2 + 5 + 1 = 12\), múltiplo de 3.
? ¿Cuál de estos números es divisible por 2, por 3 y por 5 a la vez?
+ 840
- 735
- 452
- 625
= 840 termina en 0 (es divisible por 2 y por 5) y \(8 + 4 + 0 = 12\) es múltiplo de 3.
? \(300 - 5^2\cdot 6 + 72 : 8 + \sqrt[3]{64} =\)
+ \(163\)
- \(159\)
- \(1\,659\)
- \(175\)
= \(300 - 25\cdot 6 + 72 : 8 + 4 = 300 - 150 + 9 + 4 = 163\)
@ Números enteros
? Sofía debe $1.900. Cobra 3 sueldos de $1.500 cada uno, con un descuento de $80 por cada uno. Compra unas zapatillas de $2.300. ¿Cuánto dinero tiene al final?
+ Le quedan $60 a favor.
- Queda debiendo $60.
- Le quedan $220 a favor.
- Queda debiendo $4.540.
= \(-1900 + 3\cdot 1500 - 3\cdot 80 - 2300 = -1900 + 4500 - 240 - 2300 = 60\)
? \(\sqrt[3]{-27}\cdot\sqrt[3]{-8} + \left[(-2)^3\right]^2 : \left[(-2)^3\right] + 12\cdot 5 : 10 =\)
+ \(4\)
- \(20\)
- \(-4\)
- \(-20\)
= \((-3)\cdot(-2) + (-2)^6 : (-2)^3 + 6 = 6 + 64 : (-8) + 6 = 6 - 8 + 6 = 4\)
? \(\sqrt[6]{(-3)^4\cdot(-3)^2} =\)
+ \(3\)
- \(-3\)
- \(9\)
- No existe en los enteros.
= \((-3)^4\cdot(-3)^2 = (-3)^6\), y \(\sqrt[6]{(-3)^6} = 3\) (índice par: el resultado es positivo).
@ Expresiones algebraicas
? Clasificá las expresiones algebraicas: a. \(3x^{2} + 4x - 6\) · b. \(7a^{2}b\) · c. \(x^{3} - 5x^{2} + 2x + 9\) · d. \(2p - 8q\)
+ a. trinomio · b. monomio · c. cuatrinomio · d. binomio
- a. trinomio · b. monomio · c. trinomio · d. binomio
- a. trinomio · b. trinomio · c. cuatrinomio · d. binomio
- a. binomio · b. cuatrinomio · c. monomio · d. trinomio
= Se cuentan los **términos**, que son las partes separadas por + o −: 1 término = monomio, 2 = binomio, 3 = trinomio, 4 = cuatrinomio. Un producto como \(7a^{2}b\) es un solo término (no hay + ni −). ¡Ojo! El exponente no cuenta: \(x^{3}\) es un término.
? Reducí a su mínima expresión: \(4x^{2} - 3x + 2x^{2} + 6x\)
+ \(6x^{2} + 3x\)
- \(9x^{3}\)
- \(2x^{2} + 3x\)
- \(6x^{2} - 9x\)
= Son semejantes los términos con la **misma parte literal**. Agrupamos: \(x^{2}\): \(4 + 2 = 6\); \(x\): \(-3 + 6 = 3\). Resultado: \(6x^{2} + 3x\). No se pueden juntar \(x^{2}\) con \(x\).
? Resolvé: \((3x^{2} - 2x + 5) + (4x^{2} + 6x - 1)\)
+ \(7x^{2} + 4x + 4\)
- \(-x^{2} - 8x + 6\)
- \(7x^{3} + 4x + 4\)
- \(7x^{2} + 4x + 6\)
= En la suma se mantienen todos los signos y se agrupan los términos semejantes: \((3x^{2} + 4x^{2}) + (-2x + 6x) + (5 - 1) = 7x^{2} + 4x + 4\).
? Resolvé: \((9x^{2} + 4x - 2) - (5x^{2} - 3x + 6)\)
+ \(4x^{2} + 7x - 8\)
- \(4x^{2} + x + 4\)
- \(14x^{2} + x + 4\)
- \(4x^{2} + 7x + 4\)
= ¡Ojo con la resta! El signo menos delante del paréntesis **cambia el signo de todos** los términos de adentro: \(-(5x^{2} - 3x + 6) = -5x^{2} + 3x - 6\). Después se agrupan los semejantes: \(4x^{2} + 7x - 8\).
? Resolvé: \(-2x\cdot (5x^{2} - 3x + 4)\)
+ \(-10x^{3} + 6x^{2} - 8x\)
- \(-10x^{2} + 6x - 8\)
- \(-10x^{3} + 6x^{2} + 8x\)
- \(10x^{3} - 6x^{2} + 8x\)
= Propiedad distributiva: se multiplica el monomio por **cada término**, respetando la regla de los signos. En las potencias de x de igual base se **suman** los exponentes: \((-2x)\cdot (5x^{2}) = -10x^{3}\); \((-2x)\cdot (-3x) = 6x^{2}\); \((-2x)\cdot (4) = -8x\).
? Resolvé: \((24x^{3} - 16x^{2} + 8x) : (-8x)\)
+ \(-3x^{2} + 2x - 1\)
- \(-3x^{3} + 2x^{2} - x\)
- \(3x^{2} - 2x + 1\)
- \(-3x^{2} + 2x + 1\)
= Se divide **cada término** por el monomio. En las potencias de x se **restan** los exponentes, y se aplica la regla de los signos: \(24x^{3} : (-8x) = -3x^{2}\); \(-16x^{2} : (-8x) = 2x\); \(8x : (-8x) = -1\).
? Resolvé: \((18x^{3} - 12x^{2}) : (6x) + 4x\cdot (x - 2)\)
+ \(7x^{2} - 10x\)
- \(-x^{2} + 6x\)
- \(3x^{3} + 2x^{2} - 8x\)
- \(7x^{2} - 2x\)
= 1.° División: \((18x^{3} - 12x^{2}) : (6x) = 3x^{2} - 2x\). 2.° Multiplicación: \(4x\cdot (x - 2) = 4x^{2} - 8x\). 3.° Sumamos y reducimos los términos semejantes: \((3x^{2} - 2x) + (4x^{2} - 8x) = 7x^{2} - 10x\).
? Desarrollá: \((x - 3)\cdot (x - 3)\)
+ \(x^{2} - 6x + 9\)
- \(x^{2} + 9\)
- \(x^{2} - 3x + 9\)
- \(x^{2} - 6x - 9\)
= Multiplicamos cada término del primer binomio por cada término del segundo: \(x\cdot x = x^{2}\), \(x\cdot (-3) = -3x\) (dos veces) y \((-3)\cdot (-3) = 9\). Sumamos y reducimos: \(x^{2} - 6x + 9\). ¡Ojo! No es solo \(x^{2} + 9\): falta el término del medio, \(-6x\).
@ Ecuaciones en Z
? El triple de un número, aumentado en 8, es igual al doble del siguiente de ese número. ¿Cuál es el número?
+ \(-6\)
- \(6\)
- \(-7\)
- \(10\)
= \(3x + 8 = 2\cdot(x + 1)\), entonces \(3x + 8 = 2x + 2\) y \(x = -6\)
? \(-3\cdot(x + 4) = 2\cdot(x - 1) - 15\)
+ \(x = 1\)
- \(x = -1\)
- \(x = 5\)
- \(x = -5\)
= \(-3x - 12 = 2x - 17\), entonces \(-5x = -5\) y \(x = 1\)
? \(\sqrt{x + 20} - 3 = 4\)
+ \(x = 29\)
- \(x = 69\)
- \(x = -19\)
- \(x = 1\)
= \(\sqrt{x + 20} = 7\), entonces \(x + 20 = 49\) y \(x = 29\)
? \((x - 1)^2 + 4 = 4^2\cdot(-3)^0 + \sqrt{16}\)
+ \(x = 5\) o \(x = -3\)
- \(x = 5\)
- \(x = 3\) o \(x = -5\)
- \(x = 17\) o \(x = -15\)
= \((x - 1)^2 + 4 = 16 + 4\), entonces \((x - 1)^2 = 16\): \(x - 1 = 4\) o \(x - 1 = -4\)
@ Números racionales I
? ¿Cuál es la fracción correspondiente a \(0,2\overset{\frown}{7}\)?
+ \(\frac{5}{18}\)
- \(\frac{3}{11}\)
- \(\frac{3}{10}\)
- \(\frac{25}{99}\)
= Periódica mixta: \(\frac{27 - 2}{90} = \frac{25}{90} = \frac{5}{18}\)
? \(\frac{2}{7} = 0,285714\ldots\) Su aproximación por truncamiento a los décimos y por redondeo a los centésimos son:
+ \(0,2\) y \(0,29\)
- \(0,3\) y \(0,28\)
- \(0,2\) y \(0,28\)
- \(0,3\) y \(0,29\)
= Truncar a los décimos: \(0,2\). Redondear a los centésimos: la tercera cifra es 5, entonces \(0,28\) sube a \(0,29\).
? \(\frac{0,0006\cdot 5\,000\,000}{0,00002\cdot 600\,000} =\)
+ \(2,5\cdot 10^2\)
- \(2,5\cdot 10^3\)
- \(4\cdot 10^{-3}\)
- \(2,5\cdot 10^{-2}\)
= \(\frac{6\cdot 10^{-4}\cdot 5\cdot 10^6}{2\cdot 10^{-5}\cdot 6\cdot 10^5} = \frac{30\cdot 10^2}{12\cdot 10^0} = 2,5\cdot 10^2\)
? ¿Cuál de estas listas está ordenada de menor a mayor?
+ \(-\frac{3}{2} < -1,2 < -\frac{1}{3} < 0,25 < \frac{2}{5}\)
- \(-1,2 < -\frac{3}{2} < -\frac{1}{3} < 0,25 < \frac{2}{5}\)
- \(-\frac{1}{3} < -1,2 < -\frac{3}{2} < 0,25 < \frac{2}{5}\)
- \(-\frac{3}{2} < -1,2 < -\frac{1}{3} < \frac{2}{5} < 0,25\)
= En decimales: \(-1,5 < -1,2 < -0,33\ldots < 0,25 < 0,4\)
@ Números racionales II
? \(\left(0,5 - \left(\frac{1}{2}\right)^2\right)\cdot\frac{8}{3} + \sqrt{\frac{25}{36}} : \frac{5}{12} =\)
+ \(\frac{8}{3}\)
- \(\frac{7}{3}\)
- \(\frac{13}{6}\)
- \(\frac{1}{3}\)
= \(\frac{1}{4}\cdot\frac{8}{3} + \frac{5}{6} : \frac{5}{12} = \frac{2}{3} + 2 = \frac{8}{3}\)
? \(\left(\frac{3}{5}\right)^4\cdot\left(\frac{3}{5}\right)^{-2} : \left(\frac{5}{3}\right)^{-1} =\)
+ \(\frac{3}{5}\)
- \(\frac{5}{3}\)
- \(\frac{27}{125}\)
- \(\frac{9}{25}\)
= \(\left(\frac{5}{3}\right)^{-1} = \left(\frac{3}{5}\right)^1\). Exponentes: \(4 - 2 - 1 = 1\)
? \(\sqrt[3]{\frac{5}{12}}\cdot\sqrt[3]{\frac{25}{18}} + \sqrt[3]{\frac{1}{216}} =\)
+ \(1\)
- \(\frac{5}{6}\)
- \(\frac{2}{3}\)
- \(\frac{31}{36}\)
= \(\frac{5}{12}\cdot\frac{25}{18} = \frac{125}{216}\), su raíz cúbica es \(\frac{5}{6}\); y \(\frac{5}{6} + \frac{1}{6} = 1\)
@ Ecuaciones con racionales
? \(\frac{2}{5}x - \frac{1}{2} = \frac{1}{10}x + 1\)
+ \(x = 5\)
- \(x = -5\)
- \(x = \frac{1}{5}\)
- \(x = \frac{5}{3}\)
= \(\frac{2}{5}x - \frac{1}{10}x = 1 + \frac{1}{2}\), entonces \(\frac{3}{10}x = \frac{3}{2}\) y \(x = 5\)
? \(\sqrt{\frac{3}{4}x + 1} = \frac{1}{2}\)
+ \(x = -1\)
- \(x = 1\)
- \(x = -\frac{2}{3}\)
- \(x = -\frac{4}{3}\)
= \(\frac{3}{4}x + 1 = \frac{1}{4}\), entonces \(\frac{3}{4}x = -\frac{3}{4}\) y \(x = -1\)
? \(\frac{1}{3}x + \sqrt[3]{-\frac{8}{27}} = -\frac{1}{6}\)
+ \(x = \frac{3}{2}\)
- \(x = -\frac{5}{2}\)
- \(x = \frac{1}{6}\)
- \(x = -\frac{3}{2}\)
= \(\frac{1}{3}x - \frac{2}{3} = -\frac{1}{6}\), entonces \(\frac{1}{3}x = \frac{1}{2}\) y \(x = \frac{3}{2}\)
? \(9x^2 - \left(-\frac{1}{4}\right) = \frac{1}{2}\)
+ \(x_1 = \frac{1}{6}\), \(x_2 = -\frac{1}{6}\)
- \(x = \frac{1}{6}\)
- \(x_1 = \frac{1}{36}\), \(x_2 = -\frac{1}{36}\)
- \(x_1 = \frac{1}{2}\), \(x_2 = -\frac{1}{2}\)
= \(9x^2 = \frac{1}{4}\), \(x^2 = \frac{1}{36}\), entonces \(x = \pm\frac{1}{6}\)
@ Teorema de Pitágoras
? Los catetos de un triángulo rectángulo miden 12 cm y 35 cm. ¿Cuánto mide la hipotenusa? {tri:12,35,x}
+ 37 cm
- 47 cm
- 23 cm
- 33 cm
= \(\sqrt{12^2 + 35^2} = \sqrt{144 + 1225} = \sqrt{1369} = 37\)
? La hipotenusa mide 26 cm y un cateto 10 cm. ¿Cuánto mide el otro cateto? {tri:10,x,26}
+ 24 cm
- 16 cm
- 36 cm
- 28 cm
= \(\sqrt{26^2 - 10^2} = \sqrt{676 - 100} = \sqrt{576} = 24\)
? Una rampa sube 9 m de altura a lo largo de 40 m de distancia horizontal. ¿Cuánto mide la rampa? {tri:9 m,40 m,x}
+ 41 m
- 49 m
- 31 m
- 39 m
= \(\sqrt{9^2 + 40^2} = \sqrt{81 + 1600} = \sqrt{1681} = 41\)

% m2 | Modelo 2
@ Números naturales
? ¿Cuáles son el D.C.M. y el M.C.M. de 36 y 54?
+ D.C.M. 18 y M.C.M. 108
- D.C.M. 6 y M.C.M. 108
- D.C.M. 18 y M.C.M. 1.944
- D.C.M. 9 y M.C.M. 216
= \(36 = 2^2\cdot 3^2\) y \(54 = 2\cdot 3^3\). D.C.M.: \(2\cdot 3^2 = 18\). M.C.M.: \(2^2\cdot 3^3 = 108\).
# Marcá si cada número es divisible por 2, 3, 5, 6 y/o 10.
T 534:2,3,6|725:5|810:2,3,5,6,10
= 534 es par y sus cifras suman 12; 725 termina en 5 y sus cifras suman 14; 810 termina en 0 y sus cifras suman 9.
? ¿El número 7316 es divisible por 2? ¿Y por 3? Elegí la respuesta bien justificada.
+ Sí es divisible por 2 porque termina en 6 (es par), y no es divisible por 3 porque sus cifras suman 17, que no es múltiplo de 3.
- Es divisible por 2 y por 3 porque es par.
- No es divisible por 2 porque empieza con 7, y sí por 3 porque sus cifras suman 17.
- Es divisible por 2 porque sus cifras suman 17, y no por 3 porque termina en 6.
= Criterio del 2: termina en 6, es par. Criterio del 3: \(7 + 3 + 1 + 6 = 17\), que no es múltiplo de 3.
? ¿Cuál de estos números es divisible por 6 pero no por 5?
+ 714
- 930
- 621
- 545
= 714 es par y \(7 + 1 + 4 = 12\) es múltiplo de 3 (divisible por 6); termina en 4, así que no es divisible por 5.
? \((90 - 30) : 12 + 2^4 - \sqrt{49} =\)
+ \(14\)
- \(28\)
- \(0\)
- \(22\)
= \(60 : 12 + 16 - 7 = 5 + 16 - 7 = 14\)
@ Números enteros
? Un buzo está a 25 m bajo el nivel del mar. Desciende 3 m por minuto durante 4 minutos y luego asciende 5 m por minuto durante 6 minutos. ¿Dónde queda?
+ A 7 m bajo el nivel del mar.
- A 7 m sobre el nivel del mar.
- A 13 m bajo el nivel del mar.
- A 67 m bajo el nivel del mar.
= \(-25 - 3\cdot 4 + 5\cdot 6 = -25 - 12 + 30 = -7\)
? \(\sqrt[3]{-125}\cdot\sqrt[3]{-1} + \left[(-3)^2\right]^3 : \left[(-3)^2\right]^2 + 20\cdot 3 : 12 =\)
+ \(19\)
- \(9\)
- \(-1\)
- \(24\)
= \((-5)\cdot(-1) + (-3)^6 : (-3)^4 + 5 = 5 + 9 + 5 = 19\)
? \(\sqrt[5]{(-2)^7\cdot(-2)^3} =\)
+ \(4\)
- \(-4\)
- \(-32\)
- \(32\)
= \((-2)^7\cdot(-2)^3 = (-2)^{10}\), y \(\sqrt[5]{(-2)^{10}} = (-2)^2 = 4\)
@ Expresiones algebraicas
? Clasificá las expresiones algebraicas: a. \(6y + 1\) · b. \(x^{3} + 4x^{2} - x - 3\) · c. \(-2x^{2} + 9x - 5\) · d. \(5m^{3}n\)
+ a. binomio · b. cuatrinomio · c. trinomio · d. monomio
- a. binomio · b. trinomio · c. trinomio · d. monomio
- a. binomio · b. cuatrinomio · c. trinomio · d. trinomio
- a. monomio · b. trinomio · c. cuatrinomio · d. binomio
= Se cuentan los **términos**, que son las partes separadas por + o −: 1 término = monomio, 2 = binomio, 3 = trinomio, 4 = cuatrinomio. Un producto como \(7a^{2}b\) es un solo término (no hay + ni −). ¡Ojo! El exponente no cuenta: \(x^{3}\) es un término.
? Reducí a su mínima expresión: \(7x^{2} + 2x - 4x^{2} + 3x\)
+ \(3x^{2} + 5x\)
- \(8x^{3}\)
- \(11x^{2} + 5x\)
- \(3x^{2} - x\)
= Son semejantes los términos con la **misma parte literal**. Agrupamos: \(x^{2}\): \(7 - 4 = 3\); \(x\): \(2 + 3 = 5\). Resultado: \(3x^{2} + 5x\). No se pueden juntar \(x^{2}\) con \(x\).
? Resolvé: \((2x^{2} + 5x - 4) + (3x^{2} - 7x + 1)\)
+ \(5x^{2} - 2x - 3\)
- \(-x^{2} + 12x - 5\)
- \(5x^{3} - 2x - 3\)
- \(5x^{2} - 2x - 5\)
= En la suma se mantienen todos los signos y se agrupan los términos semejantes: \((2x^{2} + 3x^{2}) + (5x - 7x) + (-4 + 1) = 5x^{2} - 2x - 3\).
? Resolvé: \((6x^{2} - x + 3) - (2x^{2} + 4x - 5)\)
+ \(4x^{2} - 5x + 8\)
- \(4x^{2} + 3x - 2\)
- \(8x^{2} + 3x - 2\)
- \(4x^{2} - 5x - 2\)
= ¡Ojo con la resta! El signo menos delante del paréntesis **cambia el signo de todos** los términos de adentro: \(-(2x^{2} + 4x - 5) = -2x^{2} - 4x + 5\). Después se agrupan los semejantes: \(4x^{2} - 5x + 8\).
? Resolvé: \(-5x\cdot (2x^{2} - 4x + 3)\)
+ \(-10x^{3} + 20x^{2} - 15x\)
- \(-10x^{2} + 20x - 15\)
- \(-10x^{3} + 20x^{2} + 15x\)
- \(10x^{3} - 20x^{2} + 15x\)
= Propiedad distributiva: se multiplica el monomio por **cada término**, respetando la regla de los signos. En las potencias de x de igual base se **suman** los exponentes: \((-5x)\cdot (2x^{2}) = -10x^{3}\); \((-5x)\cdot (-4x) = 20x^{2}\); \((-5x)\cdot (3) = -15x\).
? Resolvé: \((12x^{3} + 18x^{2} - 6x) : (-6x)\)
+ \(-2x^{2} - 3x + 1\)
- \(-2x^{3} - 3x^{2} + x\)
- \(2x^{2} + 3x - 1\)
- \(-2x^{2} - 3x - 1\)
= Se divide **cada término** por el monomio. En las potencias de x se **restan** los exponentes, y se aplica la regla de los signos: \(12x^{3} : (-6x) = -2x^{2}\); \(18x^{2} : (-6x) = -3x\); \(-6x : (-6x) = 1\).
? Resolvé: \((20x^{3} - 10x^{2}) : (5x) + 3x\cdot (x - 4)\)
+ \(7x^{2} - 14x\)
- \(x^{2} + 10x\)
- \(4x^{3} + x^{2} - 12x\)
- \(7x^{2} - 2x\)
= 1.° División: \((20x^{3} - 10x^{2}) : (5x) = 4x^{2} - 2x\). 2.° Multiplicación: \(3x\cdot (x - 4) = 3x^{2} - 12x\). 3.° Sumamos y reducimos los términos semejantes: \((4x^{2} - 2x) + (3x^{2} - 12x) = 7x^{2} - 14x\).
? Desarrollá: \((x + 7)\cdot (x + 7)\)
+ \(x^{2} + 14x + 49\)
- \(x^{2} + 49\)
- \(x^{2} + 7x + 49\)
- \(x^{2} + 14x - 49\)
= Multiplicamos cada término del primer binomio por cada término del segundo: \(x\cdot x = x^{2}\), \(x\cdot (7) = 7x\) (dos veces) y \((7)\cdot (7) = 49\). Sumamos y reducimos: \(x^{2} + 14x + 49\). ¡Ojo! No es solo \(x^{2} + 49\): falta el término del medio, \(14x\).
@ Ecuaciones en Z
? El cuádruple de la edad que tenía Tomás hace 2 años es igual al triple de la que tendrá dentro de 5 años. ¿Qué edad tiene hoy?
+ 23 años
- 7 años
- 13 años
- 17 años
= \(4\cdot(x - 2) = 3\cdot(x + 5)\), entonces \(4x - 8 = 3x + 15\) y \(x = 23\)
? \(4\cdot(x - 3) = -2\cdot(x + 9)\)
+ \(x = -1\)
- \(x = 1\)
- \(x = -5\)
- \(x = 5\)
= \(4x - 12 = -2x - 18\), entonces \(6x = -6\) y \(x = -1\)
? \(\sqrt{x - 7} + 2 = 6\)
+ \(x = 23\)
- \(x = 11\)
- \(x = 15\)
- \(x = 9\)
= \(\sqrt{x - 7} = 4\), entonces \(x - 7 = 16\) y \(x = 23\)
? \((x + 3)^2 - x^2 = 3\cdot(x + 9)\)
+ \(x = 6\)
- \(x = 9\)
- \(x = -6\)
- \(x = 12\)
= \(x^2 + 6x + 9 - x^2 = 3x + 27\), entonces \(3x = 18\) y \(x = 6\)
@ Números racionales I
? ¿Cuál es la fracción correspondiente a \(1,1\overset{\frown}{6}\)?
+ \(\frac{7}{6}\)
- \(\frac{116}{99}\)
- \(\frac{35}{33}\)
- \(\frac{58}{45}\)
= Periódica mixta: \(\frac{116 - 11}{90} = \frac{105}{90} = \frac{7}{6}\)
? ¿Qué números completan las fracciones equivalentes \(\frac{4}{9} = \frac{\square}{36} = \frac{20}{\square}\)?
+ 16 y 45
- 16 y 40
- 13 y 45
- 31 y 25
= De 9 a 36 se multiplica por 4: \(4\cdot 4 = 16\). De 4 a 20 se multiplica por 5: \(9\cdot 5 = 45\).
? \(\frac{(0,0005)^2\cdot 8\,000\,000}{0,0004} =\)
+ \(5\cdot 10^3\)
- \(5\cdot 10^{-3}\)
- \(2\cdot 10^3\)
- \(5\cdot 10^4\)
= \(\frac{25\cdot 10^{-8}\cdot 8\cdot 10^6}{4\cdot 10^{-4}} = \frac{200\cdot 10^{-2}}{4\cdot 10^{-4}} = 50\cdot 10^2 = 5\cdot 10^3\)
? ¿Cuál es el menor de estos números?
+ \(-\frac{9}{5}\)
- \(-\frac{7}{4}\)
- \(-1,7\)
- \(-\frac{5}{3}\)
= En decimales: \(-1,8\), \(-1,75\), \(-1,7\) y \(-1,66\ldots\) Entre negativos, el menor es el de mayor valor absoluto.
@ Números racionales II
? \(1,2 : \left(\frac{2}{5}\right)^2 - \sqrt[3]{\frac{8}{125}}\cdot 0,5 =\)
+ \(\frac{73}{10}\)
- \(\frac{77}{10}\)
- \(\frac{13}{10}\)
- \(\frac{37}{5}\)
= \(\frac{6}{5} : \frac{4}{25} - \frac{2}{5}\cdot\frac{1}{2} = \frac{15}{2} - \frac{1}{5} = \frac{73}{10}\)
? \(\left[\left(\frac{2}{3}\right)^2\right]^3\cdot\left(\frac{2}{3}\right)^{-5} : \left(\frac{3}{2}\right)^{-2} =\)
+ \(\frac{3}{2}\)
- \(\frac{2}{3}\)
- \(\frac{4}{9}\)
- \(\frac{9}{4}\)
= \(\left(\frac{3}{2}\right)^{-2} = \left(\frac{2}{3}\right)^2\). Exponentes: \(6 - 5 - 2 = -1\), y \(\left(\frac{2}{3}\right)^{-1} = \frac{3}{2}\)
? \(\sqrt{\frac{9}{49}}\cdot\left(\frac{3}{7}\right)^2 : \sqrt[3]{\left(\frac{343}{27}\right)^{-1}} =\)
+ \(\frac{9}{49}\)
- \(\frac{27}{343}\)
- \(\frac{3}{7}\)
- \(\frac{81}{2401}\)
= \(\frac{3}{7}\cdot\frac{9}{49} : \frac{3}{7} = \frac{9}{49}\)
@ Ecuaciones con racionales
? \(0,7x + 1,3 = 0,2x - 0,2\)
+ \(x = -3\)
- \(x = 3\)
- \(x = -\frac{11}{5}\)
- \(x = -0,3\)
= \(0,5x = -1,5\), entonces \(x = -3\)
? \(\sqrt{\frac{2}{3}x - 1} = \frac{1}{3}\)
+ \(x = \frac{5}{3}\)
- \(x = -\frac{4}{3}\)
- \(x = \frac{10}{9}\)
- \(x = 2\)
= \(\frac{2}{3}x - 1 = \frac{1}{9}\), entonces \(\frac{2}{3}x = \frac{10}{9}\) y \(x = \frac{5}{3}\)
? \(\frac{3}{4}x + \sqrt[3]{-\frac{1}{64}} = \frac{1}{2}\)
+ \(x = 1\)
- \(x = \frac{1}{3}\)
- \(x = \frac{3}{4}\)
- \(x = -1\)
= \(\frac{3}{4}x - \frac{1}{4} = \frac{1}{2}\), entonces \(\frac{3}{4}x = \frac{3}{4}\) y \(x = 1\)
? \(16x^2 - \left(-\frac{1}{9}\right) = \frac{5}{9}\)
+ \(x_1 = \frac{1}{6}\), \(x_2 = -\frac{1}{6}\)
- \(x_1 = \frac{1}{36}\), \(x_2 = -\frac{1}{36}\)
- \(x_1 = \frac{2}{3}\), \(x_2 = -\frac{2}{3}\)
- \(x = \frac{1}{6}\)
= \(16x^2 = \frac{4}{9}\), \(x^2 = \frac{1}{36}\), entonces \(x = \pm\frac{1}{6}\)
@ Teorema de Pitágoras
? Los catetos de un triángulo rectángulo miden 16 cm y 30 cm. ¿Cuánto mide la hipotenusa? {tri:16,30,x}
+ 34 cm
- 46 cm
- 14 cm
- 26 cm
= \(\sqrt{16^2 + 30^2} = \sqrt{256 + 900} = \sqrt{1156} = 34\)
? La hipotenusa mide 41 cm y un cateto 40 cm. ¿Cuánto mide el otro cateto? {tri:40,x,41}
+ 9 cm
- 1 cm
- 57 cm
- 11 cm
= \(\sqrt{41^2 - 40^2} = \sqrt{1681 - 1600} = \sqrt{81} = 9\)
? Una cancha rectangular mide 48 m de largo y 20 m de ancho. ¿Cuánto mide su diagonal? {tri:20 m,48 m,x}
+ 52 m
- 68 m
- 28 m
- 44 m
= \(\sqrt{48^2 + 20^2} = \sqrt{2304 + 400} = \sqrt{2704} = 52\)

% m3 | Modelo 3
@ Números naturales
? ¿Cuáles son el D.C.M. y el M.C.M. de 45 y 60?
+ D.C.M. 15 y M.C.M. 180
- D.C.M. 5 y M.C.M. 180
- D.C.M. 15 y M.C.M. 2.700
- D.C.M. 3 y M.C.M. 60
= \(45 = 3^2\cdot 5\) y \(60 = 2^2\cdot 3\cdot 5\). D.C.M.: \(3\cdot 5 = 15\). M.C.M.: \(2^2\cdot 3^2\cdot 5 = 180\).
# Marcá si cada número es divisible por 2, 3, 5, 6 y/o 10.
T 456:2,3,6|845:5|390:2,3,5,6,10
= 456 es par y sus cifras suman 15; 845 termina en 5 y sus cifras suman 17; 390 termina en 0 y sus cifras suman 12.
? ¿El número 3120 es divisible por 2? ¿Y por 3? Elegí la respuesta bien justificada.
+ Sí es divisible por 2 porque termina en 0 (es par), y sí es divisible por 3 porque sus cifras suman 6, que es múltiplo de 3.
- Es divisible por 2 porque termina en 0, pero no por 3 porque no termina en 3, 6 o 9.
- No es divisible por 2 porque termina en 0, y sí por 3 porque sus cifras suman 6.
- Es divisible por 3 porque empieza con 3, y por 2 porque tiene cifras pares.
= Criterio del 2: termina en 0, es par. Criterio del 3: \(3 + 1 + 2 + 0 = 6\), múltiplo de 3.
? ¿Qué se puede decir del número 7425?
+ Es divisible por 3 y por 5, pero no por 2.
- Es divisible por 6.
- Es divisible por 10.
- No es divisible por 3.
= Termina en 5 (divisible por 5, no es par) y \(7 + 4 + 2 + 5 = 18\) es múltiplo de 3.
? \(4^3 : 8 + 5\cdot(12 - 9) - \sqrt{36} =\)
+ \(17\)
- \(29\)
- \(11\)
- \(5\)
= \(64 : 8 + 5\cdot 3 - 6 = 8 + 15 - 6 = 17\)
@ Números enteros
? Joaquín debe $2.200. Hace 4 depósitos de $700 cada uno, con un descuento de $25 por cada uno. Paga una mochila de $1.100. ¿Cuánto dinero tiene al final?
+ Queda debiendo $600.
- Le quedan $600 a favor.
- Queda debiendo $525.
- Queda debiendo $700.
= \(-2200 + 4\cdot 700 - 4\cdot 25 - 1100 = -2200 + 2800 - 100 - 1100 = -600\)
? \(\sqrt[4]{(-3)^6\cdot(-3)^2} + \sqrt[3]{(-2)^9} =\)
+ \(1\)
- \(17\)
- \(-1\)
- \(-17\)
= \(\sqrt[4]{(-3)^8} = (-3)^2 = 9\) y \(\sqrt[3]{(-2)^9} = (-2)^3 = -8\); \(9 - 8 = 1\)
? \(\left[(-5)^2\right]^3 : \left[(-5)^2\right]^2 =\)
+ \(25\)
- \(-25\)
- \(625\)
- \(10\)
= \((-5)^6 : (-5)^4 = (-5)^2 = 25\)
@ Expresiones algebraicas
? Clasificá las expresiones algebraicas: a. \(-8x^{2}y\) · b. \(3a - 7b\) · c. \(4x^{3} - x^{2} + 6x - 2\) · d. \(x^{2} + 8x - 1\)
+ a. monomio · b. binomio · c. cuatrinomio · d. trinomio
- a. monomio · b. binomio · c. trinomio · d. trinomio
- a. trinomio · b. binomio · c. cuatrinomio · d. trinomio
- a. trinomio · b. cuatrinomio · c. binomio · d. monomio
= Se cuentan los **términos**, que son las partes separadas por + o −: 1 término = monomio, 2 = binomio, 3 = trinomio, 4 = cuatrinomio. Un producto como \(7a^{2}b\) es un solo término (no hay + ni −). ¡Ojo! El exponente no cuenta: \(x^{3}\) es un término.
? Reducí a su mínima expresión: \(5x^{2} - 6x + 3x^{2} + 2x\)
+ \(8x^{2} - 4x\)
- \(4x^{3}\)
- \(2x^{2} - 4x\)
- \(8x^{2} - 8x\)
= Son semejantes los términos con la **misma parte literal**. Agrupamos: \(x^{2}\): \(5 + 3 = 8\); \(x\): \(-6 + 2 = -4\). Resultado: \(8x^{2} - 4x\). No se pueden juntar \(x^{2}\) con \(x\).
? Resolvé: \((5x^{2} - 3x + 2) + (x^{2} + 8x - 7)\)
+ \(6x^{2} + 5x - 5\)
- \(4x^{2} - 11x + 9\)
- \(6x^{3} + 5x - 5\)
- \(6x^{2} + 5x + 9\)
= En la suma se mantienen todos los signos y se agrupan los términos semejantes: \((5x^{2} + x^{2}) + (-3x + 8x) + (2 - 7) = 6x^{2} + 5x - 5\).
? Resolvé: \((7x^{2} + 3x - 4) - (2x^{2} - 5x + 4)\)
+ \(5x^{2} + 8x - 8\)
- \(5x^{2} - 2x\)
- \(9x^{2} - 2x\)
- \(5x^{2} + 8x\)
= ¡Ojo con la resta! El signo menos delante del paréntesis **cambia el signo de todos** los términos de adentro: \(-(2x^{2} - 5x + 4) = -2x^{2} + 5x - 4\). Después se agrupan los semejantes: \(5x^{2} + 8x - 8\).
? Resolvé: \(-3x\cdot (6x^{2} + 2x - 5)\)
+ \(-18x^{3} - 6x^{2} + 15x\)
- \(-18x^{2} - 6x + 15\)
- \(-18x^{3} - 6x^{2} - 15x\)
- \(18x^{3} + 6x^{2} - 15x\)
= Propiedad distributiva: se multiplica el monomio por **cada término**, respetando la regla de los signos. En las potencias de x de igual base se **suman** los exponentes: \((-3x)\cdot (6x^{2}) = -18x^{3}\); \((-3x)\cdot (2x) = -6x^{2}\); \((-3x)\cdot (-5) = 15x\).
? Resolvé: \((28x^{3} - 21x^{2} + 7x) : (-7x)\)
+ \(-4x^{2} + 3x - 1\)
- \(-4x^{3} + 3x^{2} - x\)
- \(4x^{2} - 3x + 1\)
- \(-4x^{2} + 3x + 1\)
= Se divide **cada término** por el monomio. En las potencias de x se **restan** los exponentes, y se aplica la regla de los signos: \(28x^{3} : (-7x) = -4x^{2}\); \(-21x^{2} : (-7x) = 3x\); \(7x : (-7x) = -1\).
? Resolvé: \(5x\cdot (2x + 3) - (24x^{3} - 12x^{2}) : (6x)\)
+ \(6x^{2} + 17x\)
- \(14x^{2} + 13x\)
- \(6x^{2} + 13x\)
- \(6x^{2} + 2x\)
= 1.° Multiplicación: \(5x\cdot (2x + 3) = 10x^{2} + 15x\). 2.° División: \((24x^{3} - 12x^{2}) : (6x) = 4x^{2} - 2x\). 3.° Restamos (el menos cambia los signos de todo el resultado de la división) y reducimos: \((10x^{2} + 15x) - (4x^{2} - 2x) = 6x^{2} + 17x\).
? Desarrollá: \((x - 4)\cdot (x - 4)\)
+ \(x^{2} - 8x + 16\)
- \(x^{2} + 16\)
- \(x^{2} - 4x + 16\)
- \(x^{2} - 8x - 16\)
= Multiplicamos cada término del primer binomio por cada término del segundo: \(x\cdot x = x^{2}\), \(x\cdot (-4) = -4x\) (dos veces) y \((-4)\cdot (-4) = 16\). Sumamos y reducimos: \(x^{2} - 8x + 16\). ¡Ojo! No es solo \(x^{2} + 16\): falta el término del medio, \(-8x\).
@ Ecuaciones en Z
? En una librería se vendieron 120 lápices, 80 lapiceras y 40 marcadores por un total de $152.000. La lapicera cuesta $300 más que el lápiz y el marcador $500 más que la lapicera. ¿Cuánto cuesta cada uno?
+ Lápiz $400, lapicera $700, marcador $1.200
- Lápiz $400, lapicera $700, marcador $900
- Lápiz $500, lapicera $800, marcador $1.300
- Lápiz $300, lapicera $600, marcador $1.100
= \(120x + 80\cdot(x + 300) + 40\cdot(x + 800) = 152000\), entonces \(240x + 56000 = 152000\) y \(x = 400\)
? \(-2\cdot(3x - 5) = 4\cdot(x + 5)\)
+ \(x = -1\)
- \(x = 1\)
- \(x = -3\)
- \(x = 3\)
= \(-6x + 10 = 4x + 20\), entonces \(-10x = 10\) y \(x = -1\)
? \((x - 2)^2 + 1 = 3^2\cdot(-4)^0 + \sqrt{64}\)
+ \(x = 6\) o \(x = -2\)
- \(x = 6\)
- \(x = 2\) o \(x = -6\)
- \(x = 18\) o \(x = -14\)
= \((x - 2)^2 + 1 = 9 + 8\), entonces \((x - 2)^2 = 16\): \(x - 2 = 4\) o \(x - 2 = -4\)
? \(\sqrt{x + 11} - 8 = -5\)
+ \(x = -2\)
- \(x = 2\)
- \(x = 158\)
- \(x = -8\)
= \(\sqrt{x + 11} = 3\), entonces \(x + 11 = 9\) y \(x = -2\)
@ Números racionales I
? ¿Cuál es la fracción que corresponde a \(3,25\)?
+ \(\frac{13}{4}\)
- \(\frac{65}{4}\)
- \(\frac{13}{40}\)
- \(\frac{325}{99}\)
= Exacta: \(\frac{325}{100} = \frac{13}{4}\) (simplificando entre 25)
? \(\frac{4}{7} = 0,571428\ldots\) Su aproximación por truncamiento a los décimos y por redondeo a los centésimos son:
+ \(0,5\) y \(0,57\)
- \(0,6\) y \(0,57\)
- \(0,5\) y \(0,58\)
- \(0,6\) y \(0,58\)
= Truncar a los décimos: \(0,5\). Redondear a los centésimos: la tercera cifra es 1 (menor que 5), queda \(0,57\).
? \(\frac{36\,000\,000\cdot 0,00005}{0,0003\cdot 2\,000} =\)
+ \(3\cdot 10^3\)
- \(3\cdot 10^2\)
- \(3\cdot 10^{-3}\)
- \(3,3\cdot 10^{-4}\)
= \(\frac{3,6\cdot 10^7\cdot 5\cdot 10^{-5}}{3\cdot 10^{-4}\cdot 2\cdot 10^3} = \frac{18\cdot 10^2}{6\cdot 10^{-1}} = 3\cdot 10^3\)
? ¿Cuál de estas listas está ordenada de menor a mayor?
+ \(-2,5 < -\frac{9}{4} < -0,3 < \frac{1}{5} < 0,6 < \frac{2}{3}\)
- \(-\frac{9}{4} < -2,5 < -0,3 < \frac{1}{5} < 0,6 < \frac{2}{3}\)
- \(-2,5 < -\frac{9}{4} < -0,3 < \frac{1}{5} < \frac{2}{3} < 0,6\)
- \(-0,3 < -\frac{9}{4} < -2,5 < \frac{1}{5} < 0,6 < \frac{2}{3}\)
= En decimales: \(-2,5 < -2,25 < -0,3 < 0,2 < 0,6 < 0,66\ldots\)
@ Números racionales II
? \(\left(-\frac{1}{2}\right)^{-2} - 1,5 : 0,5 + \sqrt{\frac{16}{9}}\cdot 0,75 =\)
+ \(2\)
- \(-6\)
- \(4\)
- \(0\)
= \((-2)^2 - 3 + \frac{4}{3}\cdot\frac{3}{4} = 4 - 3 + 1 = 2\)
? \(\left(\frac{5}{2}\right)^{-3}\cdot\left(\frac{2}{5}\right)^{-1} : \left(\frac{2}{5}\right)^0 =\)
+ \(\frac{4}{25}\)
- \(\frac{25}{4}\)
- \(\frac{2}{5}\)
- \(\frac{8}{125}\)
= \(\left(\frac{5}{2}\right)^{-3} = \left(\frac{2}{5}\right)^3\). Exponentes: \(3 - 1 - 0 = 2\), y \(\left(\frac{2}{5}\right)^2 = \frac{4}{25}\)
? \(\sqrt[3]{\frac{5}{4}}\cdot\sqrt[3]{\frac{25}{2}} - \sqrt{\frac{9}{4}} =\)
+ \(1\)
- \(4\)
- \(\frac{5}{2}\)
- \(2\)
= \(\frac{5}{4}\cdot\frac{25}{2} = \frac{125}{8}\), su raíz cúbica es \(\frac{5}{2}\); y \(\frac{5}{2} - \frac{3}{2} = 1\)
@ Ecuaciones con racionales
? \(\frac{5}{6}x + \frac{1}{3} = \frac{1}{2}x - 1\)
+ \(x = -4\)
- \(x = 4\)
- \(x = -1\)
- \(x = -\frac{4}{9}\)
= \(\frac{5}{6}x - \frac{1}{2}x = -1 - \frac{1}{3}\), entonces \(\frac{1}{3}x = -\frac{4}{3}\) y \(x = -4\)
? \(0,4x - 0,1 = (-0,3)^2 + 0,\overset{\frown}{3}\)
+ \(x = \frac{157}{120}\)
- \(x = \frac{49}{40}\)
- \(x = \frac{127}{120}\)
- \(x = \frac{157}{300}\)
= \(0,\overset{\frown}{3} = \frac{1}{3}\). \(0,4x = 0,09 + \frac{1}{3} + 0,1 = \frac{157}{300}\), entonces \(x = \frac{157}{300} : \frac{2}{5} = \frac{157}{120}\)
? \(\sqrt{\frac{1}{5}x + 3} = 2\)
+ \(x = 5\)
- \(x = -5\)
- \(x = \frac{1}{5}\)
- \(x = 35\)
= \(\frac{1}{5}x + 3 = 4\), entonces \(\frac{1}{5}x = 1\) y \(x = 5\)
? \(25x^2 - \left(-\frac{1}{16}\right) = \frac{1}{8}\)
+ \(x_1 = \frac{1}{20}\), \(x_2 = -\frac{1}{20}\)
- \(x_1 = \frac{1}{4}\), \(x_2 = -\frac{1}{4}\)
- \(x_1 = \frac{1}{400}\), \(x_2 = -\frac{1}{400}\)
- \(x = \frac{1}{20}\)
= \(25x^2 = \frac{1}{16}\), \(x^2 = \frac{1}{400}\), entonces \(x = \pm\frac{1}{20}\)
@ Teorema de Pitágoras
? Los catetos de un triángulo rectángulo miden 7 cm y 24 cm. ¿Cuánto mide la hipotenusa? {tri:7,24,x}
+ 25 cm
- 31 cm
- 17 cm
- 23 cm
= \(\sqrt{7^2 + 24^2} = \sqrt{49 + 576} = \sqrt{625} = 25\)
? La hipotenusa mide 61 cm y un cateto 11 cm. ¿Cuánto mide el otro cateto? {tri:11,x,61}
+ 60 cm
- 50 cm
- 62 cm
- 72 cm
= \(\sqrt{61^2 - 11^2} = \sqrt{3721 - 121} = \sqrt{3600} = 60\)
? Un cable de 26 m va desde la punta de un poste de 24 m hasta el suelo. ¿A qué distancia del pie del poste está atado? {tri:24 m,x,26 m}
+ 10 m
- 2 m
- 50 m
- 14 m
= \(\sqrt{26^2 - 24^2} = \sqrt{676 - 576} = \sqrt{100} = 10\)
% h1 | Evaluación integradora 1
@ Números naturales
? En el cálculo \(6^2 : 6 + (18 - 9)\cdot 5 - \sqrt{81} + \sqrt[3]{125}\), ¿qué se resuelve primero?
+ Las potencias, las raíces y el paréntesis: \(6^2 = 36\), \(18 - 9 = 9\), \(\sqrt{81} = 9\) y \(\sqrt[3]{125} = 5\)
- La suma \(6 + (18 - 9)\), porque está primera de izquierda a derecha
- Las potencias, las raíces y el paréntesis: \(6^2 = 12\), \(18 - 9 = 9\), \(\sqrt{81} = 9\) y \(\sqrt[3]{125} = 5\)
- Todo de izquierda a derecha, sin importar las operaciones
= Jerarquía de las operaciones: 1.° paréntesis, 2.° potencias y raíces, 3.° productos y cocientes, 4.° sumas y restas (en el orden en que aparecen). ¡Ojo! \(a^2\) es \(a\cdot a\), no \(a\cdot 2\).
? Resolvé: \(6^2 : 6 + (18 - 9)\cdot 5 - \sqrt{81} + \sqrt[3]{125} =\)
+ \(47\)
- \(71\)
- \(43\)
- \(37\)
= 1.° \(6^2 = 36\), \(18 - 9 = 9\), \(\sqrt{81} = 9\), \(\sqrt[3]{125} = 5\). 2.° \(36 : 6 = 6\) y \(9\cdot 5 = 45\). 3.° Sumas y restas en orden: \(6 + 45 - 9 + 5 = 47\).
@ Números enteros
? En \(\sqrt[3]{-8}\cdot \sqrt[3]{-125} + \left[(-3)^2\right]^3 : \left[(-3)^2\right]^2 - 4\cdot (-6)\), ¿cuánto da \(\left[(-3)^2\right]^3 : \left[(-3)^2\right]^2\)?
+ \(9\)
- \(-3\)
- \(-9\)
- \(27\)
= \((-3)^2 = 9\) (exponente par: da positivo). Queda \(9^3 : 9^2 = 729 : 81 = 9\). También se puede pensar con potencia de potencia: \((-3)^6 : (-3)^4 = (-3)^2 = 9\).
? Resolvé: \(\sqrt[3]{-8}\cdot \sqrt[3]{-125} + \left[(-3)^2\right]^3 : \left[(-3)^2\right]^2 - 4\cdot (-6) =\)
+ \(43\)
- \(23\)
- \(-5\)
- \(31\)
= 1.° Raíces cúbicas: \(\sqrt[3]{-8} = -2\) y \(\sqrt[3]{-125} = -5\), y \((-2)\cdot (-5) = 10\) (menos por menos da más). 2.° Potencias: \(729 : 81 = 9\). 3.° \(4\cdot (-6) = -24\), y como está precedido por un signo menos: \(-(-24) = +24\). Resultado: \(10 + 9 + 24 = 43\).
@ Ecuaciones con números enteros
? En la ecuación \((x + 3)^2 - 18 = 5^2\cdot (-6)^0 + \sqrt{36}\), ¿cuánto vale el lado derecho?
+ \(31\)
- \(6\)
- \(-19\)
- \(156\)
= Cualquier número distinto de 0 elevado a la 0 da 1: \((-6)^0 = 1\). Entonces \(5^2\cdot 1 + \sqrt{36} = 25 + 6 = 31\).
? Resolvé la ecuación: \((x + 3)^2 - 18 = 5^2\cdot (-6)^0 + \sqrt{36}\)
+ \(x = 4 \text{ ó } x = -10\)
- \(x = 4\)
- \(x = 10 \text{ ó } x = -4\)
- \(x = 10 \text{ ó } x = -10\)
= Nos queda \((x + 3)^2 - 18 = 31\). Despejamos el cuadrado: \((x + 3)^2 = 31 + 18 = 49\). Como es un cuadrado, hay dos soluciones: \(x + 3 = 7\) o \(x + 3 = -7\). Entonces \(x = 4\) ó \(x = -10\).
@ Números racionales
? En \(\left(0{,}5 + \left(\frac{1}{2}\right)^2\right)\cdot \frac{4}{3} - \sqrt{\frac{9}{16}} : \frac{3}{2} + \left(\frac{2}{5}\right)^{3}\cdot \left(\frac{2}{5}\right)^{-1} : \left(\frac{2}{5}\right)^{1}\), ¿cuánto da el paréntesis \(\left(0{,}5 + \left(\frac{1}{2}\right)^2\right)\)?
+ \(\frac{3}{4}\)
- \(\frac{3}{2}\)
- \(1\)
- \(\frac{3}{7}\)
= Pasamos el decimal a fracción: \(0{,}5 = \frac{1}{2}\). \(\left(\frac{1}{2}\right)^2 = \frac{1}{4}\) (se elevan numerador y denominador). Sumamos: \(\frac{1}{2} + \frac{1}{4} = \frac{3}{4}\).
? En el mismo cálculo, ¿cuánto da el último término \(\left(\frac{2}{5}\right)^{3}\cdot \left(\frac{2}{5}\right)^{-1} : \left(\frac{2}{5}\right)^{1}\)?
+ \(\frac{2}{5}\)
- \(\frac{8}{125}\)
- \(\frac{4}{25}\)
- \(\frac{5}{2}\)
= Todas las potencias tienen la misma base: en el producto se suman los exponentes y en el cociente se restan. \(3 + (-1) - 1 = 1\), entonces queda \(\left(\frac{2}{5}\right)^{1}\) \(= \frac{2}{5}\).
? Resolvé: \(\left(0{,}5 + \left(\frac{1}{2}\right)^2\right)\cdot \frac{4}{3} - \sqrt{\frac{9}{16}} : \frac{3}{2} + \left(\frac{2}{5}\right)^{3}\cdot \left(\frac{2}{5}\right)^{-1} : \left(\frac{2}{5}\right)^{1} =\)
+ \(\frac{9}{10}\)
- \(\frac{11}{40}\)
- \(\frac{3}{2}\)
- \(\frac{19}{10}\)
= 1.° Paréntesis: \(\frac{3}{4}\). 2.° Raíz: \(\sqrt{\frac{9}{16}} = \frac{3}{4}\). 3.° Último término: \(\frac{2}{5}\). 4.° Multiplicamos y dividimos: \(\frac{3}{4}\cdot \frac{4}{3} = 1\) y \(\frac{3}{4} : \frac{3}{2} = \frac{3}{4}\cdot \frac{2}{3} = \frac{1}{2}\). 5.° Sumamos y restamos: \(1 - \frac{1}{2} + \frac{2}{5} = \frac{9}{10}\).
@ Ecuaciones con números racionales
? En la ecuación \(\frac{2}{5}x - 0{,}6 = (-0{,}2)^2 + \sqrt{\frac{1}{4}}\), ¿cuánto vale el lado derecho?
+ \(\frac{27}{50}\)
- \(\frac{23}{50}\)
- \(\frac{9}{10}\)
- \(\frac{29}{100}\)
= \((-0{,}2)^2 = 0{,}04\) (exponente par: da positivo; ¡ojo con las comas! \(0{,}2\cdot 0{,}2 = 0{,}04\)). \(\sqrt{\frac{1}{4}} = \frac{1}{2}\). Sumamos: \(0{,}04 + \frac{1}{2} = \frac{1}{25} + \frac{1}{2} = \frac{27}{50}\).
? Resolvé la ecuación: \(\frac{2}{5}x - 0{,}6 = (-0{,}2)^2 + \sqrt{\frac{1}{4}}\)
+ \(x = \frac{57}{20}\)
- \(x = -\frac{3}{20}\)
- \(x = \frac{57}{125}\)
- \(x = \frac{37}{50}\)
= Nos queda \(\frac{2}{5}x - 0{,}6 = \frac{27}{50}\). Pasamos \(-0{,}6\) sumando: \(\frac{2}{5}x = \frac{27}{50} + \frac{3}{5} = \frac{57}{50}\). Pasamos \(\frac{2}{5}\) dividiendo: \(x = \frac{57}{50} : \frac{2}{5} = \frac{57}{50}\cdot \frac{5}{2} = \frac{57}{20}\).
@ Teorema de Pitágoras
? Un barrilete está volando a 63 m de altura, justo arriba de un punto que está a 16 m de donde se ató el hilo al piso. Si el hilo está bien tirante, ¿cuánto mide? {tri:63 m,16 m,x}
+ \(x = \sqrt{16^2 + 63^2}\)
- \(x = \sqrt{63^2 - 16^2}\)
- \(x = 16 + 63\)
- \(x = (16 + 63)^2\)
= Se forma un triángulo rectángulo y lo que buscamos es el lado opuesto al ángulo recto: la hipotenusa. Hipotenusa² = cateto² + cateto².
? ¿Cuánto mide x? (mismo problema: catetos de 16 m y 63 m)
+ 65 m
- 79 m
- 60,9 m
- 4225 m
= \(x^2 = 16^2 + 63^2 = 256 + 3969 = 4225\). Sacamos raíz cuadrada: \(x = \sqrt{4225} = 65\) m.

% h2 | Evaluación integradora 2
@ Números naturales
? En el cálculo \(4^2 : 4 + (25 - 13)\cdot 2 - \sqrt{16} + \sqrt[3]{216}\), ¿qué se resuelve primero?
+ Las potencias, las raíces y el paréntesis: \(4^2 = 16\), \(25 - 13 = 12\), \(\sqrt{16} = 4\) y \(\sqrt[3]{216} = 6\)
- La suma \(4 + (25 - 13)\), porque está primera de izquierda a derecha
- Las potencias, las raíces y el paréntesis: \(4^2 = 8\), \(25 - 13 = 12\), \(\sqrt{16} = 4\) y \(\sqrt[3]{216} = 6\)
- Todo de izquierda a derecha, sin importar las operaciones
= Jerarquía de las operaciones: 1.° paréntesis, 2.° potencias y raíces, 3.° productos y cocientes, 4.° sumas y restas (en el orden en que aparecen). ¡Ojo! \(a^2\) es \(a\cdot a\), no \(a\cdot 2\).
? Resolvé: \(4^2 : 4 + (25 - 13)\cdot 2 - \sqrt{16} + \sqrt[3]{216} =\)
+ \(30\)
- \(34\)
- \(28\)
- \(18\)
= 1.° \(4^2 = 16\), \(25 - 13 = 12\), \(\sqrt{16} = 4\), \(\sqrt[3]{216} = 6\). 2.° \(16 : 4 = 4\) y \(12\cdot 2 = 24\). 3.° Sumas y restas en orden: \(4 + 24 - 4 + 6 = 30\).
@ Números enteros
? En \(\sqrt[3]{-1}\cdot \sqrt[3]{-27} + \left[(-6)^2\right]^3 : \left[(-6)^2\right]^2 - 5\cdot (-3)\), ¿cuánto da \(\left[(-6)^2\right]^3 : \left[(-6)^2\right]^2\)?
+ \(36\)
- \(-6\)
- \(-36\)
- \(216\)
= \((-6)^2 = 36\) (exponente par: da positivo). Queda \(36^3 : 36^2 = 46656 : 1296 = 36\). También se puede pensar con potencia de potencia: \((-6)^6 : (-6)^4 = (-6)^2 = 36\).
? Resolvé: \(\sqrt[3]{-1}\cdot \sqrt[3]{-27} + \left[(-6)^2\right]^3 : \left[(-6)^2\right]^2 - 5\cdot (-3) =\)
+ \(54\)
- \(48\)
- \(24\)
- \(12\)
= 1.° Raíces cúbicas: \(\sqrt[3]{-1} = -1\) y \(\sqrt[3]{-27} = -3\), y \((-1)\cdot (-3) = 3\) (menos por menos da más). 2.° Potencias: \(46656 : 1296 = 36\). 3.° \(5\cdot (-3) = -15\), y como está precedido por un signo menos: \(-(-15) = +15\). Resultado: \(3 + 36 + 15 = 54\).
@ Ecuaciones con números enteros
? En la ecuación \((x + 6)^2 - 37 = 6^2\cdot (-3)^0 + \sqrt{64}\), ¿cuánto vale el lado derecho?
+ \(44\)
- \(8\)
- \(-28\)
- \(116\)
= Cualquier número distinto de 0 elevado a la 0 da 1: \((-3)^0 = 1\). Entonces \(6^2\cdot 1 + \sqrt{64} = 36 + 8 = 44\).
? Resolvé la ecuación: \((x + 6)^2 - 37 = 6^2\cdot (-3)^0 + \sqrt{64}\)
+ \(x = 3 \text{ ó } x = -15\)
- \(x = 3\)
- \(x = 15 \text{ ó } x = -3\)
- \(x = 1 \text{ ó } x = -15\)
= Nos queda \((x + 6)^2 - 37 = 44\). Despejamos el cuadrado: \((x + 6)^2 = 44 + 37 = 81\). Como es un cuadrado, hay dos soluciones: \(x + 6 = 9\) o \(x + 6 = -9\). Entonces \(x = 3\) ó \(x = -15\).
@ Números racionales
? En \(\left(0{,}4 + \left(\frac{1}{5}\right)^2\right)\cdot \frac{5}{11} - \sqrt{\frac{4}{25}} : \frac{4}{5} + \left(\frac{3}{4}\right)^{2}\cdot \left(\frac{3}{4}\right)^{-1} : \left(\frac{3}{4}\right)^{1}\), ¿cuánto da el paréntesis \(\left(0{,}4 + \left(\frac{1}{5}\right)^2\right)\)?
+ \(\frac{11}{25}\)
- \(\frac{4}{5}\)
- \(\frac{3}{5}\)
- \(\frac{1}{7}\)
= Pasamos el decimal a fracción: \(0{,}4 = \frac{2}{5}\). \(\left(\frac{1}{5}\right)^2 = \frac{1}{25}\) (se elevan numerador y denominador). Sumamos: \(\frac{2}{5} + \frac{1}{25} = \frac{11}{25}\).
? En el mismo cálculo, ¿cuánto da el último término \(\left(\frac{3}{4}\right)^{2}\cdot \left(\frac{3}{4}\right)^{-1} : \left(\frac{3}{4}\right)^{1}\)?
+ \(1\)
- \(\frac{9}{16}\)
- \(\frac{3}{4}\)
- \(0\)
= Todas las potencias tienen la misma base: en el producto se suman los exponentes y en el cociente se restan. \(2 + (-1) - 1 = 0\), entonces queda \(\left(\frac{3}{4}\right)^{0}\) \(= 1\). ¡Ojo! Todo número (distinto de 0) elevado a la 0 da 1.
? Resolvé: \(\left(0{,}4 + \left(\frac{1}{5}\right)^2\right)\cdot \frac{5}{11} - \sqrt{\frac{4}{25}} : \frac{4}{5} + \left(\frac{3}{4}\right)^{2}\cdot \left(\frac{3}{4}\right)^{-1} : \left(\frac{3}{4}\right)^{1} =\)
+ \(\frac{7}{10}\)
- \(\frac{22}{25}\)
- \(-\frac{3}{10}\)
- \(\frac{19}{22}\)
= 1.° Paréntesis: \(\frac{11}{25}\). 2.° Raíz: \(\sqrt{\frac{4}{25}} = \frac{2}{5}\). 3.° Último término: \(1\). 4.° Multiplicamos y dividimos: \(\frac{11}{25}\cdot \frac{5}{11} = \frac{1}{5}\) y \(\frac{2}{5} : \frac{4}{5} = \frac{2}{5}\cdot \frac{5}{4} = \frac{1}{2}\). 5.° Sumamos y restamos: \(\frac{1}{5} - \frac{1}{2} + 1 = \frac{7}{10}\).
@ Ecuaciones con números racionales
? En la ecuación \(\frac{3}{4}x - 0{,}5 = (-0{,}4)^2 + \sqrt{\frac{1}{25}}\), ¿cuánto vale el lado derecho?
+ \(\frac{9}{25}\)
- \(\frac{1}{25}\)
- \(1\)
- \(\frac{1}{5}\)
= \((-0{,}4)^2 = 0{,}16\) (exponente par: da positivo; ¡ojo con las comas! \(0{,}4\cdot 0{,}4 = 0{,}16\)). \(\sqrt{\frac{1}{25}} = \frac{1}{5}\). Sumamos: \(0{,}16 + \frac{1}{5} = \frac{4}{25} + \frac{1}{5} = \frac{9}{25}\).
? Resolvé la ecuación: \(\frac{3}{4}x - 0{,}5 = (-0{,}4)^2 + \sqrt{\frac{1}{25}}\)
+ \(x = \frac{86}{75}\)
- \(x = -\frac{14}{75}\)
- \(x = \frac{129}{200}\)
- \(x = \frac{11}{100}\)
= Nos queda \(\frac{3}{4}x - 0{,}5 = \frac{9}{25}\). Pasamos \(-0{,}5\) sumando: \(\frac{3}{4}x = \frac{9}{25} + \frac{1}{2} = \frac{43}{50}\). Pasamos \(\frac{3}{4}\) dividiendo: \(x = \frac{43}{50} : \frac{3}{4} = \frac{43}{50}\cdot \frac{4}{3} = \frac{86}{75}\).
@ Teorema de Pitágoras
? La pantalla de un televisor mide 45 cm de ancho y 28 cm de alto. ¿Cuánto mide su diagonal? {tri:28 cm,45 cm,x}
+ \(x = \sqrt{28^2 + 45^2}\)
- \(x = \sqrt{45^2 - 28^2}\)
- \(x = 28 + 45\)
- \(x = (28 + 45)^2\)
= Se forma un triángulo rectángulo y lo que buscamos es el lado opuesto al ángulo recto: la hipotenusa. Hipotenusa² = cateto² + cateto².
? ¿Cuánto mide x? (mismo problema: catetos de 28 cm y 45 cm)
+ 53 cm
- 73 cm
- 35,2 cm
- 2809 cm
= \(x^2 = 28^2 + 45^2 = 784 + 2025 = 2809\). Sacamos raíz cuadrada: \(x = \sqrt{2809} = 53\) cm.

% h3 | Evaluación integradora 3
@ Números naturales
? En el cálculo \(10^2 : 10 + (30 - 16)\cdot 3 - \sqrt{100} + \sqrt[3]{8}\), ¿qué se resuelve primero?
+ Las potencias, las raíces y el paréntesis: \(10^2 = 100\), \(30 - 16 = 14\), \(\sqrt{100} = 10\) y \(\sqrt[3]{8} = 2\)
- La suma \(10 + (30 - 16)\), porque está primera de izquierda a derecha
- Las potencias, las raíces y el paréntesis: \(10^2 = 20\), \(30 - 16 = 14\), \(\sqrt{100} = 10\) y \(\sqrt[3]{8} = 2\)
- Todo de izquierda a derecha, sin importar las operaciones
= Jerarquía de las operaciones: 1.° paréntesis, 2.° potencias y raíces, 3.° productos y cocientes, 4.° sumas y restas (en el orden en que aparecen). ¡Ojo! \(a^2\) es \(a\cdot a\), no \(a\cdot 2\).
? Resolvé: \(10^2 : 10 + (30 - 16)\cdot 3 - \sqrt{100} + \sqrt[3]{8} =\)
+ \(44\)
- \(64\)
- \(36\)
- \(40\)
= 1.° \(10^2 = 100\), \(30 - 16 = 14\), \(\sqrt{100} = 10\), \(\sqrt[3]{8} = 2\). 2.° \(100 : 10 = 10\) y \(14\cdot 3 = 42\). 3.° Sumas y restas en orden: \(10 + 42 - 10 + 2 = 44\).
@ Números enteros
? En \(\sqrt[3]{-64}\cdot \sqrt[3]{-8} + \left[(-2)^2\right]^3 : \left[(-2)^2\right]^2 - 9\cdot (-2)\), ¿cuánto da \(\left[(-2)^2\right]^3 : \left[(-2)^2\right]^2\)?
+ \(4\)
- \(-2\)
- \(-4\)
- \(8\)
= \((-2)^2 = 4\) (exponente par: da positivo). Queda \(4^3 : 4^2 = 64 : 16 = 4\). También se puede pensar con potencia de potencia: \((-2)^6 : (-2)^4 = (-2)^2 = 4\).
? Resolvé: \(\sqrt[3]{-64}\cdot \sqrt[3]{-8} + \left[(-2)^2\right]^3 : \left[(-2)^2\right]^2 - 9\cdot (-2) =\)
+ \(30\)
- \(14\)
- \(-6\)
- \(24\)
= 1.° Raíces cúbicas: \(\sqrt[3]{-64} = -4\) y \(\sqrt[3]{-8} = -2\), y \((-4)\cdot (-2) = 8\) (menos por menos da más). 2.° Potencias: \(64 : 16 = 4\). 3.° \(9\cdot (-2) = -18\), y como está precedido por un signo menos: \(-(-18) = +18\). Resultado: \(8 + 4 + 18 = 30\).
@ Ecuaciones con números enteros
? En la ecuación \((x + 2)^2 - 11 = 3^2\cdot (-7)^0 + \sqrt{25}\), ¿cuánto vale el lado derecho?
+ \(14\)
- \(5\)
- \(-4\)
- \(68\)
= Cualquier número distinto de 0 elevado a la 0 da 1: \((-7)^0 = 1\). Entonces \(3^2\cdot 1 + \sqrt{25} = 9 + 5 = 14\).
? Resolvé la ecuación: \((x + 2)^2 - 11 = 3^2\cdot (-7)^0 + \sqrt{25}\)
+ \(x = 3 \text{ ó } x = -7\)
- \(x = 3\)
- \(x = 7 \text{ ó } x = -3\)
- \(x = 1 \text{ ó } x = -7\)
= Nos queda \((x + 2)^2 - 11 = 14\). Despejamos el cuadrado: \((x + 2)^2 = 14 + 11 = 25\). Como es un cuadrado, hay dos soluciones: \(x + 2 = 5\) o \(x + 2 = -5\). Entonces \(x = 3\) ó \(x = -7\).
@ Números racionales
? En \(\left(0{,}1 + \left(\frac{1}{2}\right)^2\right)\cdot \frac{8}{7} - \sqrt{\frac{36}{49}} : \frac{3}{7} + \left(\frac{5}{3}\right)^{4}\cdot \left(\frac{5}{3}\right)^{-2} : \left(\frac{5}{3}\right)^{1}\), ¿cuánto da el paréntesis \(\left(0{,}1 + \left(\frac{1}{2}\right)^2\right)\)?
+ \(\frac{7}{20}\)
- \(\frac{11}{10}\)
- \(\frac{3}{5}\)
- \(\frac{1}{7}\)
= Pasamos el decimal a fracción: \(0{,}1 = \frac{1}{10}\). \(\left(\frac{1}{2}\right)^2 = \frac{1}{4}\) (se elevan numerador y denominador). Sumamos: \(\frac{1}{10} + \frac{1}{4} = \frac{7}{20}\).
? En el mismo cálculo, ¿cuánto da el último término \(\left(\frac{5}{3}\right)^{4}\cdot \left(\frac{5}{3}\right)^{-2} : \left(\frac{5}{3}\right)^{1}\)?
+ \(\frac{5}{3}\)
- \(\frac{125}{27}\)
- \(\frac{25}{9}\)
- \(\frac{3}{5}\)
= Todas las potencias tienen la misma base: en el producto se suman los exponentes y en el cociente se restan. \(4 + (-2) - 1 = 1\), entonces queda \(\left(\frac{5}{3}\right)^{1}\) \(= \frac{5}{3}\).
? Resolvé: \(\left(0{,}1 + \left(\frac{1}{2}\right)^2\right)\cdot \frac{8}{7} - \sqrt{\frac{36}{49}} : \frac{3}{7} + \left(\frac{5}{3}\right)^{4}\cdot \left(\frac{5}{3}\right)^{-2} : \left(\frac{5}{3}\right)^{1} =\)
+ \(\frac{1}{15}\)
- \(\frac{1249}{735}\)
- \(-\frac{3}{5}\)
- \(\frac{97}{105}\)
= 1.° Paréntesis: \(\frac{7}{20}\). 2.° Raíz: \(\sqrt{\frac{36}{49}} = \frac{6}{7}\). 3.° Último término: \(\frac{5}{3}\). 4.° Multiplicamos y dividimos: \(\frac{7}{20}\cdot \frac{8}{7} = \frac{2}{5}\) y \(\frac{6}{7} : \frac{3}{7} = \frac{6}{7}\cdot \frac{7}{3} = 2\). 5.° Sumamos y restamos: \(\frac{2}{5} - 2 + \frac{5}{3} = \frac{1}{15}\).
@ Ecuaciones con números racionales
? En la ecuación \(\frac{4}{3}x - 0{,}1 = (-0{,}5)^2 + \sqrt{\frac{1}{9}}\), ¿cuánto vale el lado derecho?
+ \(\frac{7}{12}\)
- \(\frac{1}{12}\)
- \(\frac{4}{3}\)
- \(\frac{13}{36}\)
= \((-0{,}5)^2 = 0{,}25\) (exponente par: da positivo; ¡ojo con las comas! \(0{,}5\cdot 0{,}5 = 0{,}25\)). \(\sqrt{\frac{1}{9}} = \frac{1}{3}\). Sumamos: \(0{,}25 + \frac{1}{3} = \frac{1}{4} + \frac{1}{3} = \frac{7}{12}\).
? Resolvé la ecuación: \(\frac{4}{3}x - 0{,}1 = (-0{,}5)^2 + \sqrt{\frac{1}{9}}\)
+ \(x = \frac{41}{80}\)
- \(x = \frac{29}{80}\)
- \(x = \frac{41}{45}\)
- \(x = -\frac{13}{20}\)
= Nos queda \(\frac{4}{3}x - 0{,}1 = \frac{7}{12}\). Pasamos \(-0{,}1\) sumando: \(\frac{4}{3}x = \frac{7}{12} + \frac{1}{10} = \frac{41}{60}\). Pasamos \(\frac{4}{3}\) dividiendo: \(x = \frac{41}{60} : \frac{4}{3} = \frac{41}{60}\cdot \frac{3}{4} = \frac{41}{80}\).
@ Teorema de Pitágoras
? Para sostener un poste de 24 m de altura se coloca un cable desde la punta hasta un punto del suelo que está a 45 m de la base. ¿Cuánto mide el cable? {tri:24 m,45 m,x}
+ \(x = \sqrt{24^2 + 45^2}\)
- \(x = \sqrt{45^2 - 24^2}\)
- \(x = 24 + 45\)
- \(x = (24 + 45)^2\)
= Se forma un triángulo rectángulo y lo que buscamos es el lado opuesto al ángulo recto: la hipotenusa. Hipotenusa² = cateto² + cateto².
? ¿Cuánto mide x? (mismo problema: catetos de 24 m y 45 m)
+ 51 m
- 69 m
- 38,1 m
- 2601 m
= \(x^2 = 24^2 + 45^2 = 576 + 2025 = 2601\). Sacamos raíz cuadrada: \(x = \sqrt{2601} = 51\) m.
`;
