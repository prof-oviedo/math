// Contenido de Aprendé y practicá de 1.º año (formato explicado en notes.js)
window.AP1=String.raw`
# int1 | Evaluación integradora | Repaso integrador
> Un **repaso rápido** de los 5 temas de la Evaluación integradora: números naturales (M.C.M. y D.C.M.), ecuaciones con potencias, sistema sexagesimal, ángulos opuestos por el vértice y construcción de triángulos (caso LLL). Para la teoría completa y más práctica de cada tema, mirá el apunte de ese tema. Al final está el **Repaso integrador**: un ejercicio de cada tema, como en la evaluación, con sus respuestas.
## Números naturales: M.C.M. y D.C.M.
R: M.C.M. (mínimo común múltiplo) :: se usa cuando algo **se repite** cada cierta cantidad de tiempo y buscamos **cuándo vuelve a coincidir**.
R: D.C.M. (divisor común mayor) :: se usa cuando hay que **repartir en grupos o kits iguales**, sin que sobre nada.
T: En los dos casos se **factorizan** los números en primos. Para el **M.C.M.** se toman **todos los factores** (comunes y no comunes) con su **mayor exponente**. Para el **D.C.M.** se toman **solo los factores comunes** con su **menor exponente**.
E: M.C.M. y D.C.M.
Q: M.C.M.(8, 12, 20) y D.C.M.(60, 84)
P: Factorizamos: \(8 = 2^{3}\), \(12 = 2^{2}\cdot 3\), \(20 = 2^{2}\cdot 5\).
P: M.C.M.: todos los factores con el mayor exponente: \(2^{3}\cdot 3\cdot 5 = 120\).
P: Factorizamos: \(60 = 2^{2}\cdot 3\cdot 5\), \(84 = 2^{2}\cdot 3\cdot 7\).
P: D.C.M.: solo los factores comunes con el menor exponente: \(2^{2}\cdot 3 = 12\).
A: M.C.M.(8, 12, 20) = 120 y D.C.M.(60, 84) = 12
E: problema de M.C.M. con horario
Q: Tres colectivos pasan por la parada cada 9, 12 y 15 minutos. Hoy coinciden los tres a las 7:40. ¿A qué hora vuelven a coincidir?
P: Se repiten y queremos saber cuándo vuelven a coincidir: usamos el M.C.M. \(9 = 3^{2}\), \(12 = 2^{2}\cdot 3\), \(15 = 3\cdot 5\).
P: M.C.M. \(= 2^{2}\cdot 3^{2}\cdot 5 = 180\) minutos, o sea 3 horas.
P: 7:40 + 3 h = 10:40.
A: Vuelven a coincidir a las 10:40.
X: Resolvé cada problema. Primero decidí si es de M.C.M. o de D.C.M.
I: Dos faros se encienden cada 18 y 24 segundos. Si se encendieron juntos, ¿cuántos segundos después vuelven a encenderse juntos? || M.C.M.(18, 24) = 72: a los 72 segundos.
I: Hay 72 figuritas y 108 stickers para armar sobres iguales, la mayor cantidad posible, sin que sobre nada. ¿Cuántos sobres se arman y qué tiene cada uno? || D.C.M.(72, 108) = 36 sobres, con 2 figuritas y 3 stickers cada uno.
I: Tres alarmas suenan cada 10, 25 y 30 minutos. Sonaron juntas a las 8:20. ¿A qué hora vuelven a sonar juntas? || M.C.M.(10, 25, 30) = 150 minutos = 2 h 30 min: a las 10:50.
## Ecuaciones con potencias
R: Producto de potencias de igual base :: se **suman** los exponentes: \(a^{n}\cdot a^{m} = a^{n+m}\).
R: Cociente de potencias de igual base :: se **restan** los exponentes: \(a^{n} : a^{m} = a^{n-m}\).
T: En estas ecuaciones **no hace falta desarrollar** \((x + a)^2\): se despeja el **paréntesis completo** y después se saca la raíz cuadrada.
E: ecuación con potencias
Q: \((x + 3)^2 + 6^{26}\cdot 6^{10} : 6^{34} = 10^2\)
P: Resolvemos las potencias de igual base: \(26 + 10 - 34 = 2\), queda \(6^{2} = 36\).
P: Resolvemos \(10^2 = 100\).
P: Despejamos el paréntesis completo: \((x + 3)^2 = 100 - 36 = 64\).
P: Sacamos la raíz: \(x + 3 = \sqrt{64} = 8\), entonces \(x = 8 - 3 = 5\).
A: \(x = 5\)
X: Resolvé cada ecuación.
I: \((x + 1)^2 + 3^{11}\cdot 3^{5} : 3^{14} = 5^2\) || \(3^{2} = 9\); \((x + 1)^2 = 25 - 9 = 16\); \(x + 1 = 4\); \(x = 3\).
I: \((x + 2)^2 + 2^{13}\cdot 2^{6} : 2^{15} = 5^2\) || \(2^{4} = 16\); \((x + 2)^2 = 25 - 16 = 9\); \(x + 2 = 3\); \(x = 1\).
I: \((x + 4)^2 + 7^{10}\cdot 7^{8} : 7^{16} = 25^2\) || \(7^{2} = 49\); \((x + 4)^2 = 625 - 49 = 576\); \(x + 4 = 24\); \(x = 20\).
## Sistema sexagesimal
R: Equivalencias :: 1° = 60' y 1' = 60".
R: Suma :: si los segundos o los minutos llegan a 60 o más, se restan 60 y se suma 1 a la columna de la izquierda.
R: Resta :: si arriba hay menos que lo que se resta, se **pide prestado** 1 a la columna de la izquierda (que vale 60 de la columna siguiente).
R: Multiplicación :: se multiplica cada columna y se ajusta de a 60, empezando por los segundos.
R: División :: se empieza por los **grados**; lo que sobra se pasa a minutos (× 60) y se suma a los minutos, y lo mismo de minutos a segundos.
E: suma
Q: 14° 36' 48" + 22° 45' 57" + 9° 38' 25"
P: Segundos: 48 + 57 + 25 = 130" = 2' 10". Anoto 10" y llevo 2'.
P: Minutos: 36 + 45 + 38 + 2 = 121' = 2° 1'. Anoto 1' y llevo 2°.
P: Grados: 14 + 22 + 9 + 2 = 47°.
A: 47° 1' 10"
E: división exacta
Q: 52° 3' 0" : 5
P: Grados: 52 : 5 = 10 y sobran 2° = 120'. 120' + 3' = 123'.
P: Minutos: 123 : 5 = 24 y sobran 3' = 180". 180" + 0" = 180".
P: Segundos: 180 : 5 = 36.
A: 10° 24' 36"
X: Resolvé cada cálculo.
I: 26° 47' 38" + 35° 29' 51" || 62° 17' 29"
I: 12° 58' 44" + 28° 16' 39" + 7° 45' 52" || 49° 1' 15"
I: 83° 14' 22" − 46° 38' 47" || 36° 35' 35"
I: 57° 6' 15" − 19° 42' 38" || 37° 23' 37"
I: 9° 37' 48" · 6 || 57° 46' 48"
I: 15° 26' 35" · 4 || 61° 46' 20"
I: 76° 22' 30" : 6 || 12° 43' 45"
I: 103° 11' 15" : 9 || 11° 27' 55"
## Ángulos opuestos por el vértice
T: {geo:260,200 | 1:ln 157.2,201.4,102.8,-1.4 | 1:ln 39.1,152.5,220.9,47.5 | 1:pt 130,100,0,0 | 1:ano 130,100,30,105,34,52 ω | 1:anb 130,100,210,285,34,52 θ | 1:an 130,100,105,210,26,44 π | 1:ang 130,100,285,390,26,44 ε}
R: \(\hat{\omega} = \hat{\theta}\) :: dos rectas que se cruzan forman 4 ángulos. Los **opuestos por el vértice** son **iguales**.
R: \(\hat{\pi} = \hat{\varepsilon} = 180° - \hat{\omega}\) :: los ángulos que están uno al lado del otro (adyacentes) son **suplementarios**: suman 180°.
E: hallar x y los 4 ángulos
Q: \(\hat{\omega} = 5x + 15°\) y \(\hat{\theta} = 3x + 31°\)
P: Como son opuestos por el vértice, son iguales: \(5x + 15° = 3x + 31°\).
P: Pasamos las x a un lado y los números al otro: \(5x - 3x = 31° - 15°\), \(2x = 16°\), \(x = 8\).
P: \(\hat{\omega} = \hat{\theta} = 5\cdot 8 + 15° = 55°\).
P: \(\hat{\pi} = \hat{\varepsilon} = 180° - 55° = 125°\).
A: \(x = 8\); \(\hat{\omega} = \hat{\theta} = 55°\); \(\hat{\pi} = \hat{\varepsilon} = 125°\)
G: geo 260,200 | 1:ln 157.2,201.4,102.8,-1.4 | 1:ln 39.1,152.5,220.9,47.5 | 1:pt 130,100,0,0 | 1:ano 130,100,30,105,34,52 5x + 15° | 1:anb 130,100,210,285,34,52 3x + 31° | 4:an 130,100,105,210,26,44 π | 4:ang 130,100,285,390,26,44 ε
X: En cada caso, hallá x y los 4 ángulos, usando la figura de arriba.
I: \(\hat{\omega} = 6x + 14°\) y \(\hat{\theta} = 4x + 40°\) || \(2x = 26°\), \(x = 13\). \(\hat{\omega} = \hat{\theta} = 92°\), \(\hat{\pi} = \hat{\varepsilon} = 88°\)
I: \(\hat{\omega} = 8x - 22°\) y \(\hat{\theta} = 3x + 33°\) || \(5x = 55°\), \(x = 11\). \(\hat{\omega} = \hat{\theta} = 66°\), \(\hat{\pi} = \hat{\varepsilon} = 114°\)
I: \(\hat{\omega} = 2x + 61°\) y \(\hat{\theta} = 5x + 7°\) || \(3x = 54°\), \(x = 18\). \(\hat{\omega} = \hat{\theta} = 97°\), \(\hat{\pi} = \hat{\varepsilon} = 83°\)
## Construcción de triángulos (caso LLL)
R: 1 :: Trazar un lado con la regla.
R: 2 :: Con el compás, trazar un arco con radio igual al segundo lado, con centro en un extremo.
R: 3 :: Trazar otro arco con radio igual al tercer lado, con centro en el otro extremo.
R: 4 :: Unir el punto donde se cortan los arcos con los dos extremos del primer lado.
T: **Desigualdad triangular:** la suma de los dos lados menores tiene que ser **mayor** que el lado mayor. Si no se cumple, el triángulo no se puede construir. Revisala **antes** de construir.
E: caso LLL
Q: Construí el triángulo ABC con AB = 9 cm, BC = 11 cm y AC = 14 cm.
P: Revisamos la desigualdad triangular: 9 + 11 = 20 > 14. Se cumple: el triángulo existe.
P: Trazamos AB = 9 cm con la regla.
P: Con el compás en A, abertura 14 cm (la medida de AC), trazamos un arco por encima del segmento.
P: Con el compás en B, abertura 11 cm (la medida de BC), trazamos otro arco que corte al anterior: ahí está C.
P: Unimos A con C y B con C con la regla.
A: Triángulo ABC construido (AB = 9 cm, BC = 11 cm, AC = 14 cm).
G: geo 240,230 | 1:txr 120,222 9 + 11 > 14 · 9 + 14 > 11 · 11 + 14 > 9 | 2:sgb 30,190,138.0,190 | 2:pt 30,190,-10,6 A | 2:pt 138.0,190,10,6 B | 2:txb 84.0,205 9 cm | 3:ca 30,190,168.0,37,67 | 4:ca 138.0,190,132.0,77,107 | 4:pt 134.0,58.1,8,-10 C | 5:sgb 30,190,134.0,58.1 | 5:sgb 138.0,190,134.0,58.1 | 5:txb 66.0,124.0 14 cm | 5:txb 152.0,124.0 11 cm
X: ¿Se puede construir un triángulo con estos lados? Si se puede, construilo en tu carpeta con regla y compás.
I: 7 cm, 10 cm y 12 cm || **Sí**: 7 + 10 = 17 > 12.
I: 4 cm, 5 cm y 10 cm || **No**: 4 + 5 = 9, que no es mayor que 10.
I: 6 cm, 6 cm y 11 cm || **Sí**: 6 + 6 = 12 > 11 (es isósceles).
I: 3 cm, 8 cm y 11 cm || **No**: 3 + 8 = 11, que no es mayor que 11 (los lados quedan "aplastados" sobre el tercero).
## Repaso integrador
T: Un ejercicio de cada tema, con la misma estructura que la Evaluación integradora. Resolvelos en una hoja mostrando todo el procedimiento y después compará con la solución.
X: Repaso integrador.
I: **Números naturales.** Tres alarmas suenan cada 6, 16 y 24 minutos respectivamente. Ahora sonaron las tres juntas. ¿Cuándo volverán a sonar juntas? || M.C.M.(6, 16, 24) = 48: vuelven a sonar juntas 48 minutos después.
I: **Ecuaciones.** Resolvé: \((x + 6)^2 + 3^{15}\cdot 3^{33} : 3^{45} = 14^2\) || \(3^{3} = 27\); \((x + 6)^2 = 196 - 27 = 169\); \(x + 6 = 13\); \(x = 7\).
I: **Sistema sexagesimal.** Resolvé: 17° 38' 46" + 21° 42' 39" + 12° 19' 57" || 51° 41' 22"
I: **Ángulos.** \(\hat{\omega} = 7x + 9°\) y \(\hat{\theta} = 3x + 57°\). Hallá x y los cuatro ángulos. || \(4x = 48°\), \(x = 12\). \(\hat{\omega} = \hat{\theta} = 93°\), \(\hat{\pi} = \hat{\varepsilon} = 87°\)
I: **Triángulos.** Construí (con regla, compás y transportador) el triángulo con lados 8 cm, 15 cm y 19 cm. || 8 + 15 = 23 > 19: sí se puede construir. Trazás uno de los lados y usás el compás desde cada extremo con las otras dos medidas.
# n1 | Unidad 1 | Números naturales
> Para repasar y practicar los contenidos de **Números Naturales**. Cada tema tiene la teoría explicada, ejemplos resueltos paso a paso (muy parecidos a los ejercicios de la evaluación) y ejercicios con sus soluciones, para que puedas autocorregirte. Recordá: en 1.º año trabajamos siempre con números naturales, así que ningún resultado, ni siquiera un paso intermedio, puede dar negativo.
## Potencias: propiedades de la potenciación
R: Producto de potencias de igual base :: \(a^m\cdot a^n = a^{m+n}\) (se **suman** los exponentes)
R: Cociente de potencias de igual base :: \(a^m : a^n = a^{m-n}\) (se **restan** los exponentes)
R: Potencia de otra potencia :: \((a^m)^n = a^{m\cdot n}\) (se **multiplican** los exponentes)
R: Exponente 0 :: toda potencia de exponente 0 (con base distinta de 0) es igual a 1: \(a^0 = 1\)
T: **Atención:** estas propiedades solo valen cuando todas las potencias tienen la **misma base**. Si las bases son distintas, hay que resolver cada potencia por separado.
E: producto y cociente de potencias
Q: \(2^8 : 2^5\cdot 2^2 =\)
P: La división y la multiplicación tienen el mismo "rango": se resuelven en el orden en que aparecen, de izquierda a derecha. Primero \(2^8 : 2^5\).
P: Como es un cociente de potencias de igual base, restamos los exponentes: \(8 - 5 = 3\), queda \(2^3\).
P: Ahora resolvemos \(2^3\cdot 2^2\): como es un producto de potencias de igual base, sumamos los exponentes: \(3 + 2 = 5\), queda \(2^5\).
P: Resolvemos la potencia final: \(2^5 = 32\).
A: \(32\)
E: potencia de una potencia que da exponente 0
Q: \((5^6\cdot 5^4) : (5^5)^2 =\)
P: Resolvemos el paréntesis: producto de potencias de igual base, sumamos exponentes: \(6 + 4 = 10\), queda \(5^{10}\).
P: Resolvemos la potencia de potencia: \((5^5)^2\), multiplicamos los exponentes: \(5\cdot 2 = 10\), queda \(5^{10}\).
P: Dividimos potencias de igual base: \(5^{10} : 5^{10}\), restamos los exponentes: \(10 - 10 = 0\), queda \(5^0\).
P: Toda potencia de exponente 0 es igual a 1. Ojo: no es 0, ¡es un error muy común!
A: \(1\)
X: Resolvé aplicando las propiedades de la potenciación.
I: \(2^9 : 2^6\cdot 2^3 =\) || \(2^6 = 64\)
I: \(3^{10} : 3^7\cdot 3^2 =\) || \(3^5 = 243\)
I: \(4^{11} : 4^8\cdot 4^3 =\) || \(4^6 = 4096\)
I: \(6^{13} : 6^{10}\cdot 6^2 =\) || \(6^5 = 7776\)
I: \((3^7\cdot 3^5) : (3^6)^2 =\) || \(3^{12} : 3^{12} = 3^0 = 1\)
I: \((9^8\cdot 9^6) : (9^7)^2 =\) || \(9^{14} : 9^{14} = 9^0 = 1\)
I: \((11^9\cdot 11^7) : (11^8)^2 =\) || \(11^{16} : 11^{16} = 11^0 = 1\)
I: \((7^{11}\cdot 7^9) : (7^{10})^2 =\) || \(7^{20} : 7^{20} = 7^0 = 1\)
## Orden (jerarquía) de las operaciones
R: 1° :: lo que está dentro de paréntesis ( ) y corchetes [ ], de adentro hacia afuera
R: 2° :: potencias y raíces
R: 3° :: multiplicaciones y divisiones, en el orden en que aparecen (de izquierda a derecha)
R: 4° :: sumas y restas, en el orden en que aparecen (de izquierda a derecha)
T: **Atención:** en cada paso el resultado tiene que ser un número natural. Si en algún momento te da negativo, revisá el cálculo: hay un error.
E: cálculo combinado con paréntesis
Q: \(140 - (6^2 + 5\cdot 4) : 7 + 3\cdot 4 =\)
P: Dentro del paréntesis, primero la potencia: \(6^2 = 36\).
P: Dentro del paréntesis, ahora la multiplicación: \(5\cdot 4 = 20\).
P: Sumamos dentro del paréntesis: \(36 + 20 = 56\). Queda: \(140 - 56 : 7 + 3\cdot 4\)
P: Resolvemos la división: \(56 : 7 = 8\).
P: Resolvemos la multiplicación: \(3\cdot 4 = 12\).
P: Quedaron solo sumas y restas: las resolvemos de izquierda a derecha: \(140 - 8 + 12 = 132 + 12 = 144\).
A: \(144\)
E: cálculo combinado con corchetes
Q: \([31 + (12 - 7)^2] : 7 + 8\cdot 8 =\)
P: Dentro del corchete hay un paréntesis: lo resolvemos primero: \(12 - 7 = 5\).
P: Ahora resolvemos la potencia: \(5^2 = 25\).
P: Sumamos dentro del corchete: \(31 + 25 = 56\).
P: Resolvemos la división: \(56 : 7 = 8\).
P: Resolvemos la multiplicación: \(8\cdot 8 = 64\).
P: Sumamos: \(8 + 64 = 72\).
A: \(72\)
X: Resolvé aplicando el orden de las operaciones.
I: \(165 - (8^2 + 5\cdot 7) : 9 =\) || \(165 - 99 : 9 = 165 - 11 = 154\)
I: \(200 - (3^2 + 3\cdot 2) : 5 =\) || \(200 - 15 : 5 = 200 - 3 = 197\)
I: \(215 - (8^2 + 8\cdot 5) : 13 =\) || \(215 - 104 : 13 = 215 - 8 = 207\)
I: \(195 - (5^2 + 7\cdot 2) : 13 =\) || \(195 - 39 : 13 = 195 - 3 = 192\)
I: \([17 + (14 - 11)^2] : 13 + 7\cdot 2 =\) || \(26 : 13 + 14 = 2 + 14 = 16\)
I: \([26 + (9 - 7)^2] : 5 + 2\cdot 8 =\) || \(30 : 5 + 16 = 6 + 16 = 22\)
I: \([23 + (15 - 12)^2] : 8 + 5\cdot 7 =\) || \(32 : 8 + 35 = 4 + 35 = 39\)
I: \([33 + (16 - 13)^2] : 7 + 7\cdot 8 =\) || \(42 : 7 + 56 = 6 + 56 = 62\)
## Criterios de divisibilidad
T: ¿Cómo sé si un número es divisible por otro, sin dividir?
R: Divisible por 2 :: cuando termina en una cifra par (0, 2, 4, 6 u 8).
R: Divisible por 3 :: cuando la suma de todas sus cifras da un múltiplo de 3.
R: Divisible por 5 :: cuando termina en 0 o en 5.
R: Divisible por 6 :: cuando es divisible por 2 **y** por 3 al mismo tiempo.
R: Divisible por 10 :: cuando termina en 0.
E: aplicar los 5 criterios a un mismo número
Q: ¿540 es divisible por 2, 3, 5, 6 y 10?
P: ¿Divisible por 2? Termina en 0 (par): **sí**.
P: ¿Divisible por 3? Suma de cifras: \(5 + 4 + 0 = 9\), que es múltiplo de 3: **sí**.
P: ¿Divisible por 5? Termina en 0: **sí**.
P: ¿Divisible por 6? Es divisible por 2 y por 3 a la vez: **sí**.
P: ¿Divisible por 10? Termina en 0: **sí**.
A: 540 es divisible por 2, 3, 5, 6 y 10.
X: Marcá si el número de cada columna es divisible por 2, 3, 5, 6 y/o 10. Cuando termines, tocá **Corregir**.
DIV: 126:2,3,6|215:5|342:2,3,6|480:2,3,5,6,10|561:3|630:2,3,5,6,10|715:5|804:2,3,6|945:3,5|1000:2,5,10
X: Justificá si cada número es divisible por 3 y por 5 (como en la evaluación).
I: ¿3.216 es divisible por 3 y por 5? || Por 3: **sí** (la suma de sus cifras es 12, múltiplo de 3). Por 5: **no** (termina en 6).
I: ¿7.450 es divisible por 3 y por 5? || Por 3: **no** (la suma de sus cifras es 16, que no es múltiplo de 3). Por 5: **sí** (termina en 0).
I: ¿2.847 es divisible por 3 y por 5? || Por 3: **sí** (la suma de sus cifras es 21, múltiplo de 3). Por 5: **no** (termina en 7).
I: ¿9.530 es divisible por 3 y por 5? || Por 3: **no** (la suma de sus cifras es 17, que no es múltiplo de 3). Por 5: **sí** (termina en 0).
## D.C.M. y M.C.M.
T: Descomponemos cada número en sus **factores primos** (como un árbol de factores).
R: D.C.M. (Divisor Común Mayor) :: se toman los factores primos **comunes** a todos los números, cada uno elevado al **menor** exponente con el que aparece.
R: M.C.M. (Múltiplo Común Menor) :: se toman **todos** los factores primos (comunes y no comunes), cada uno elevado al **mayor** exponente con el que aparece.
E: D.C.M. y M.C.M. de dos números
Q: 18 y 24
P: Descomponemos en factores primos: \(18 = 2\cdot 3^2\) y \(24 = 2^3\cdot 3\).
P: Para el D.C.M. tomamos los factores comunes (2 y 3) con el menor exponente: \(2\cdot 3 = 6\).
P: Para el M.C.M. tomamos todos los factores (2 y 3) con el mayor exponente: \(2^3\cdot 3^2 = 8\cdot 9 = 72\).
A: D.C.M.(18, 24) = 6 y M.C.M.(18, 24) = 72
E: D.C.M. y M.C.M. de tres números
Q: 24, 36 y 60
P: Descomponemos: \(24 = 2^3\cdot 3\), \(36 = 2^2\cdot 3^2\) y \(60 = 2^2\cdot 3\cdot 5\).
P: D.C.M.: factores comunes a los tres (2 y 3) con el menor exponente: \(2^2\cdot 3 = 4\cdot 3 = 12\).
P: M.C.M.: todos los factores con el mayor exponente: \(2^3\cdot 3^2\cdot 5 = 8\cdot 9\cdot 5 = 360\).
A: D.C.M.(24, 36, 60) = 12 y M.C.M.(24, 36, 60) = 360
X: Calculá el D.C.M. y el M.C.M. en cada caso.
I: 20 y 30 || D.C.M. 10, M.C.M. 60
I: 16 y 40 || D.C.M. 8, M.C.M. 80
I: 27 y 45 || D.C.M. 9, M.C.M. 135
I: 14 y 35 || D.C.M. 7, M.C.M. 70
I: 32 y 48 || D.C.M. 16, M.C.M. 96
I: 18 y 42 || D.C.M. 6, M.C.M. 126
I: 12, 18 y 24 || D.C.M. 6, M.C.M. 72
I: 15, 25 y 35 || D.C.M. 5, M.C.M. 525
I: 20, 30 y 50 || D.C.M. 10, M.C.M. 300
I: 16, 24 y 40 || D.C.M. 8, M.C.M. 240
## Problemas: ¿M.C.M. o D.C.M.?
R: Usamos M.C.M. :: cuando el problema habla de hechos que **se repiten** cada cierto tiempo (colectivos, relojes, máquinas, personas que van a un lugar) y preguntan cuándo vuelven a **coincidir** todos juntos.
R: Usamos D.C.M. :: cuando el problema habla de **repartir o agrupar en partes iguales**, usando todo el material, sin que sobre nada, y preguntan por la **mayor cantidad posible** de grupos, bolsitas o kits.
E: problema de M.C.M.
Q: Dos amigas van a la pileta: una cada 18 días y la otra cada 24 días. Si hoy coincidieron las dos, ¿dentro de cuántos días volverán a coincidir?
P: Son hechos que se repiten y hay que saber cuándo vuelven a coincidir: usamos el **M.C.M.**
P: Descomponemos: \(18 = 2\cdot 3^2\) y \(24 = 2^3\cdot 3\).
P: M.C.M.(18, 24) \(= 2^3\cdot 3^2 = 8\cdot 9 = 72\).
A: Vuelven a coincidir dentro de 72 días.
E: problema de D.C.M.
Q: Se tienen 36 caramelos y 24 alfajores para armar la mayor cantidad posible de bolsitas iguales, usando todo, sin que sobre nada. ¿Cuántas bolsitas se pueden armar? ¿Cuántos caramelos y cuántos alfajores tendrá cada una?
P: Hay que repartir en partes iguales, usando todo y sin que sobre nada, buscando la mayor cantidad posible de bolsitas: usamos el **D.C.M.**
P: D.C.M.(36, 24) = 12, entonces se pueden armar 12 bolsitas.
P: Repartimos: \(36 : 12 = 3\) caramelos por bolsita y \(24 : 12 = 2\) alfajores por bolsita.
A: 12 bolsitas, con 3 caramelos y 2 alfajores cada una.
X: Resolvé cada problema (pensá primero si usás M.C.M. o D.C.M.).
I: Tres colectivos pasan por la misma parada: uno cada 10 minutos, otro cada 15 minutos y otro cada 20 minutos. Si ahora pasaron los tres juntos, ¿dentro de cuántos minutos volverán a coincidir? || M.C.M.(10, 15, 20) = 60. Dentro de 60 minutos.
I: Tres amigos van al club: uno cada 8 días, otro cada 12 días y otro cada 18 días. Si hoy coincidieron los tres, ¿dentro de cuántos días volverán a coincidir? || M.C.M.(8, 12, 18) = 72. Dentro de 72 días.
I: Tres relojes dan una señal sonora: uno cada 6 minutos, otro cada 9 minutos y otro cada 15 minutos. Si ahora sonaron juntos, ¿dentro de cuántos minutos volverán a sonar los tres a la vez? || M.C.M.(6, 9, 15) = 90. Dentro de 90 minutos.
I: En una fábrica, tres máquinas se detienen para mantenimiento: una cada 14 días, otra cada 21 días y otra cada 28 días. Si hoy se detuvieron las tres juntas, ¿dentro de cuántos días volverá a pasar lo mismo? || M.C.M.(14, 21, 28) = 84. Dentro de 84 días.
I: Se tienen 60 caramelos y 40 chicles para armar la mayor cantidad posible de bolsitas iguales, usando todo, sin que sobre nada. ¿Cuántas bolsitas se pueden armar? ¿Cuántos caramelos y cuántos chicles tendrá cada una? || D.C.M.(60, 40) = 20 bolsitas, con 3 caramelos y 2 chicles cada una.
I: Una docente tiene 90 lápices y 54 gomas para repartir en la mayor cantidad posible de cajas iguales, sin que sobre nada. ¿Cuántas cajas puede armar? ¿Cuántos lápices y cuántas gomas tendrá cada una? || D.C.M.(90, 54) = 18 cajas, con 5 lápices y 3 gomas cada una.
I: Para el acto escolar se juntaron 48 banderines y 36 globos, para repartir en la mayor cantidad posible de paquetes iguales, sin que sobre nada. ¿Cuántos paquetes se pueden armar? ¿Cuántos banderines y cuántos globos tendrá cada uno? || D.C.M.(48, 36) = 12 paquetes, con 4 banderines y 3 globos cada uno.
I: Se tienen 84 cuadernos y 63 carpetas para armar la mayor cantidad posible de kits iguales, usando todo, sin que sobre nada. ¿Cuántos kits se pueden armar? ¿Cuántos cuadernos y cuántas carpetas tendrá cada uno? || D.C.M.(84, 63) = 21 kits, con 4 cuadernos y 3 carpetas cada uno.

# e1 | Unidad 2 | Ecuaciones
> Para repasar y practicar la resolución de **ecuaciones con números naturales**. Cada tema tiene la teoría explicada, ejemplos resueltos paso a paso (muy parecidos a los ejercicios de la evaluación) y ejercicios con sus soluciones. Recordá: en 1.º año la solución de cada ecuación tiene que ser un número natural.
## ¿Qué es una ecuación?
T: Una **ecuación** es una igualdad entre dos expresiones en la que hay un valor desconocido, llamado **incógnita** (generalmente la letra x).
T: Todo lo que está a la izquierda del signo "=" se llama **primer miembro**, y todo lo que está a la derecha, **segundo miembro**. Resolver una ecuación es encontrar el valor de x que hace que la igualdad sea verdadera.
T: Para despejar la incógnita usamos **operaciones inversas**:
R: Lo que está sumando :: pasa restando
R: Lo que está restando :: pasa sumando
R: Lo que está multiplicando :: pasa dividiendo
R: Lo que está dividiendo :: pasa multiplicando
T: **Atención:** cada vez que "pasamos" un número al otro miembro, en realidad estamos aplicando la operación inversa en ambos miembros. Siempre tenés que hacer lo mismo de los dos lados para que la igualdad se mantenga.
E: ecuación de un paso
Q: \(x + 23 = 58\)
P: El 23 está sumando en el primer miembro, así que pasa restando al segundo miembro: \(x = 58 - 23\)
P: Resolvemos la resta: \(58 - 23 = 35\)
A: \(x = 35\)
E: ecuación de dos pasos
Q: \(4x - 9 = 51\)
P: El 9 está restando, así que pasa sumando al segundo miembro: \(4x = 51 + 9\)
P: Resolvemos la suma: \(4x = 60\)
P: El 4 está multiplicando a la x, así que pasa dividiendo: \(x = 60 : 4\)
P: Resolvemos la división: \(x = 15\)
A: \(x = 15\)
X: Resolvé despejando la incógnita.
I: \(x + 23 = 58\) || \(x = 35\)
I: \(x - 17 = 29\) || \(x = 46\)
I: \(6x = 90\) || \(x = 15\)
I: \(x : 7 = 12\) || \(x = 84\)
I: \(4x + 9 = 61\) || \(x = 13\)
I: \(3x - 14 = 40\) || \(x = 18\)
I: \(x : 5 + 8 = 20\) || \(x = 60\)
I: \(2x + 7 = 5x - 20\) || \(27 = 3x\), entonces \(x = 9\)
## Ecuaciones con potencias
T: Antes de despejar, siempre resolvemos primero las **potencias numéricas** (usando las propiedades: producto y cociente de potencias de igual base, potencia de otra potencia y exponente 0).
T: Si la incógnita queda dentro de un paréntesis elevado al cuadrado, como \((x + a)^2 = N\), para despejar la x aplicamos la **raíz cuadrada** en ambos miembros (es la operación inversa de elevar al cuadrado): \(x + a = \sqrt{N}\).
T: Si la x aparece en los dos miembros, agrupamos todos los términos con x de un lado y los números del otro.
T: **Atención:** para que \((x + a)^2 = N\) tenga solución con números naturales, N tiene que ser un cuadrado perfecto. Antes de aplicar la raíz, fijate que dé "exacto".
E: paréntesis al cuadrado más una potencia
Q: \((x + 4)^2 + 3^3 = 14^2\)
P: Resolvemos las potencias numéricas: \(3^3 = 27\) y \(14^2 = 196\). La ecuación queda: \((x + 4)^2 + 27 = 196\)
P: El 27 está sumando, pasa restando: \((x + 4)^2 = 196 - 27 = 169\)
P: Aplicamos raíz cuadrada en ambos miembros (\(\sqrt{169} = 13\)): \(x + 4 = 13\)
P: El 4 está sumando, pasa restando: \(x = 13 - 4 = 9\)
A: \(x = 9\)
E: x en ambos miembros, con cociente de potencias
Q: \(4x - 4^{12} : 4^{10} = x + 8\)
P: Resolvemos el cociente de potencias de igual base (restamos exponentes): \(4^{12} : 4^{10} = 4^2 = 16\). Queda: \(4x - 16 = x + 8\)
P: Agrupamos las x en el primer miembro (la x del segundo miembro pasa restando): \(4x - x - 16 = 8\), es decir, \(3x - 16 = 8\)
P: El 16 pasa sumando: \(3x = 8 + 16 = 24\)
P: El 3 pasa dividiendo: \(x = 24 : 3 = 8\)
A: \(x = 8\)
X: Resolvé cada ecuación.
I: \((x + 1)^2 + 3^3 = 14^2\) || \((x + 1)^2 = 169\), \(x + 1 = 13\), \(x = 12\)
I: \(3x - 5^{10} : 5^8 = x + 1\) || \(3x - 25 = x + 1\), \(2x = 26\), \(x = 13\)
I: \((x + 2)^2 + 3^3 = 14^2\) || \((x + 2)^2 = 169\), \(x + 2 = 13\), \(x = 11\)
I: \(4x - 5^{14} : 5^{12} = x + 2\) || \(4x - 25 = x + 2\), \(3x = 27\), \(x = 9\)
I: \((x + 3)^2 + 3^3 = 14^2\) || \((x + 3)^2 = 169\), \(x + 3 = 13\), \(x = 10\)
I: \(3x - 5^{11} : 5^9 = x + 3\) || \(3x - 25 = x + 3\), \(2x = 28\), \(x = 14\)
I: \((x + 2)^2 + 4^3 = 10^2\) || \((x + 2)^2 = 36\), \(x + 2 = 6\), \(x = 4\)
I: \(3x - 5^{13} : 5^{11} = x + 7\) || \(3x - 25 = x + 7\), \(2x = 32\), \(x = 16\)
## Ecuaciones con raíz cuadrada
T: Si la incógnita está **dentro de una raíz cuadrada**, como \(\sqrt{dx + e} = r\), aplicamos la operación inversa: **elevamos al cuadrado** ambos miembros: \(dx + e = r^2\). Desde ahí, la ecuación queda como una ecuación "normal".
T: Si aparece la raíz cuadrada de un número (sin x), primero la resolvemos como un cálculo: \(\sqrt{36} = 6\), porque \(6^2 = 36\).
T: **Atención:** antes de elevar al cuadrado, dejá la raíz **sola** en uno de los miembros (pasá todo lo demás para el otro lado). Si elevás al cuadrado con otros términos todavía sumando o restando afuera de la raíz, el resultado va a estar mal.
E: raíz cuadrada con x adentro
Q: \(\sqrt{6x + 7} + 2\cdot 10^0 = 3^2\)
P: Resolvemos las potencias numéricas: \(10^0 = 1\), entonces \(2\cdot 10^0 = 2\); y \(3^2 = 9\). Queda: \(\sqrt{6x + 7} + 2 = 9\)
P: El 2 está sumando, pasa restando: \(\sqrt{6x + 7} = 9 - 2 = 7\)
P: Ahora la raíz está sola. Elevamos al cuadrado ambos miembros: \(6x + 7 = 7^2 = 49\)
P: El 7 pasa restando: \(6x = 49 - 7 = 42\)
P: El 6 pasa dividiendo: \(x = 42 : 6 = 7\)
A: \(x = 7\)
E: x en ambos miembros, con raíz cuadrada de un número
Q: \(3x - 3^9 : 3^7 = \sqrt{16} + 5^0 + x\)
P: Resolvemos el cociente de potencias: \(3^9 : 3^7 = 3^2 = 9\)
P: Resolvemos la raíz y la potencia de exponente 0: \(\sqrt{16} = 4\) (porque \(4^2 = 16\)) y \(5^0 = 1\). Queda: \(3x - 9 = 5 + x\)
P: Agrupamos las x en el primer miembro y los números en el segundo: \(3x - x = 5 + 9\), es decir, \(2x = 14\)
P: El 2 pasa dividiendo: \(x = 14 : 2 = 7\)
A: \(x = 7\)
X: Resolvé cada ecuación.
I: \(\sqrt{3x + 1} + 9\cdot 10^0 = 4^2\) || \(\sqrt{3x + 1} = 7\), \(3x + 1 = 49\), \(x = 16\)
I: \(\sqrt{9x + 16} + 2\cdot 10^0 = 4^2\) || \(\sqrt{9x + 16} = 14\), \(9x + 16 = 196\), \(x = 20\)
I: \(\sqrt{8x + 28} + 6\cdot 10^0 = 4^2\) || \(\sqrt{8x + 28} = 10\), \(8x + 28 = 100\), \(x = 9\)
I: \(\sqrt{5x + 25} + 6\cdot 10^0 = 4^2\) || \(\sqrt{5x + 25} = 10\), \(5x + 25 = 100\), \(x = 15\)
I: \(3x - 2^{10} : 2^7 = \sqrt{9} + 9^0 + x\) || \(3x - 8 = 4 + x\), \(2x = 12\), \(x = 6\)
I: \(3x - 2^{11} : 2^8 = \sqrt{49} + 6^0 + x\) || \(3x - 8 = 8 + x\), \(2x = 16\), \(x = 8\)
I: \(3x - 5^8 : 5^7 = \sqrt{196} + 2^0 + x\) || \(3x - 5 = 15 + x\), \(2x = 20\), \(x = 10\)
I: \(4x - 3^{10} : 3^8 = \sqrt{676} + 7^0 + x\) || \(4x - 9 = 27 + x\), \(3x = 36\), \(x = 12\)
## Ecuaciones con paréntesis (propiedad distributiva)
T: La **propiedad distributiva** dice que un número que multiplica a una suma o resta dentro de un paréntesis multiplica a cada término por separado: \(a\cdot (b + c) = a\cdot b + a\cdot c\).
T: Cuando hay paréntesis en los dos miembros, aplicamos la distributiva en cada uno por separado. Después agrupamos los términos con x de un lado, los números del otro, y resolvemos.
T: **Atención:** resolvé siempre primero **todos** los paréntesis (aplicando la distributiva), antes de empezar a "pasar" términos de un miembro al otro.
E: paréntesis en ambos miembros
Q: \(6\cdot (x - 2) = (2x + 4)\cdot 2 + 10\)
P: Aplicamos la distributiva en el primer miembro: \(6\cdot (x - 2) = 6x - 12\)
P: Aplicamos la distributiva en el segundo miembro: \((2x + 4)\cdot 2 = 4x + 8\). Queda: \(6x - 12 = 4x + 8 + 10\)
P: Resolvemos la suma del segundo miembro: \(6x - 12 = 4x + 18\)
P: Agrupamos las x en el primer miembro (4x pasa restando): \(2x - 12 = 18\)
P: El 12 pasa sumando: \(2x = 18 + 12 = 30\)
P: El 2 pasa dividiendo: \(x = 30 : 2 = 15\)
A: \(x = 15\)
X: Resolvé aplicando la propiedad distributiva.
I: \(6\cdot (x - 2) = (2x + 5)\cdot 2 + 10\) || \(6x - 12 = 4x + 20\), \(2x = 32\), \(x = 16\)
I: \(8\cdot (x - 3) = (3x + 2)\cdot 2 + 10\) || \(8x - 24 = 6x + 14\), \(2x = 38\), \(x = 19\)
I: \(8\cdot (x - 3) = (3x + 4)\cdot 2 + 10\) || \(8x - 24 = 6x + 18\), \(2x = 42\), \(x = 21\)
I: \(10\cdot (x - 2) = (4x + 3)\cdot 2 + 10\) || \(10x - 20 = 8x + 16\), \(2x = 36\), \(x = 18\)
I: \(10\cdot (x - 2) = (4x + 5)\cdot 2 + 16\) || \(10x - 20 = 8x + 26\), \(2x = 46\), \(x = 23\)
I: \(7\cdot (x - 2) = (2x + 6)\cdot 2 + 16\) || \(7x - 14 = 4x + 28\), \(3x = 42\), \(x = 14\)
I: \(9\cdot (x - 3) = (3x + 5)\cdot 2 + 14\) || \(9x - 27 = 6x + 24\), \(3x = 51\), \(x = 17\)
I: \(9\cdot (x - 3) = (3x + 7)\cdot 2 + 19\) || \(9x - 27 = 6x + 33\), \(3x = 60\), \(x = 20\)
## Planteo de problemas: edad y reparto
R: 1° :: identificamos qué dato no conocemos: ese es nuestro valor x.
R: 2° :: traducimos las palabras clave: "el doble, triple, cuádruple, quíntuplo de" es multiplicar por 2, 3, 4 o 5; "la mitad, tercera, cuarta parte de" es dividir por 2, 3 o 4.
R: 3° :: armamos la ecuación completa a partir del enunciado y la resolvemos.
R: 4° :: en los problemas de **reparto**, llamamos x a una de las cantidades y escribimos la otra en función de x (sumando o restando la diferencia). La suma de las dos da el total.
T: **Atención:** siempre conviene verificar el resultado reemplazando la x por el valor hallado en el enunciado original.
E: problema de edad
Q: El cuádruple de la edad de Milagros es igual a la tercera parte de 132. ¿Qué edad tiene Milagros?
P: Llamamos x a la edad de Milagros.
P: "El cuádruple de x" se traduce como \(4x\); "la tercera parte de 132" se traduce como \(132 : 3\).
P: Planteamos la ecuación: \(4x = 132 : 3\), es decir, \(4x = 44\)
P: El 4 pasa dividiendo: \(x = 44 : 4 = 11\)
A: Milagros tiene 11 años.
E: problema de reparto
Q: Entre Nahuel y Brisa tienen 500 figuritas. Nahuel tiene 80 figuritas más que Brisa. ¿Cuántas figuritas tiene cada uno?
P: Llamamos x a la cantidad de figuritas de Brisa (la menor). Entonces Nahuel tiene \(x + 80\).
P: Planteamos la ecuación con el total: \(x + (x + 80) = 500\)
P: Juntamos las x: \(2x + 80 = 500\)
P: El 80 pasa restando: \(2x = 500 - 80 = 420\)
P: El 2 pasa dividiendo: \(x = 420 : 2 = 210\). Nahuel: \(210 + 80 = 290\)
A: Brisa tiene 210 figuritas y Nahuel, 290.
X: Planteá la ecuación y resolvé cada problema.
I: El triple de la edad de Ramiro es igual a la mitad de 102. ¿Qué edad tiene Ramiro? || \(3x = 102 : 2\), \(3x = 51\), \(x = 17\). Ramiro tiene 17 años.
I: El quíntuplo de la edad de Abril es igual a la cuarta parte de 260. ¿Qué edad tiene Abril? || \(5x = 260 : 4\), \(5x = 65\), \(x = 13\). Abril tiene 13 años.
I: El séxtuplo de la edad de Ian es igual a la tercera parte de 270. ¿Qué edad tiene Ian? || \(6x = 270 : 3\), \(6x = 90\), \(x = 15\). Ian tiene 15 años.
I: El séptuplo de la edad de Pilar es igual a la mitad de 168. ¿Qué edad tiene Pilar? || \(7x = 168 : 2\), \(7x = 84\), \(x = 12\). Pilar tiene 12 años.
I: Entre Facundo y Zoe tienen 420 bolitas. Facundo tiene 60 bolitas más que Zoe. ¿Cuántas bolitas tiene cada uno? || \(x + (x + 60) = 420\), \(2x = 360\), \(x = 180\). Zoe: 180; Facundo: 240.
I: Entre Mora y Santino tienen 650 láminas. Santino tiene 90 láminas más que Mora. ¿Cuántas láminas tiene cada uno? || \(x + (x + 90) = 650\), \(2x = 560\), \(x = 280\). Mora: 280; Santino: 370.
I: Entre Valentino y Lola tienen 340 chapitas. Valentino tiene 44 chapitas más que Lola. ¿Cuántas chapitas tiene cada uno? || \(x + (x + 44) = 340\), \(2x = 296\), \(x = 148\). Lola: 148; Valentino: 192.
I: Entre Ciro y Emma tienen 560 cromos. Ciro tiene 72 cromos más que Emma. ¿Cuántos cromos tiene cada uno? || \(x + (x + 72) = 560\), \(2x = 488\), \(x = 244\). Emma: 244; Ciro: 316.

# sx1 | Unidad 3 | Sistema sexagesimal
> Para repasar y practicar el **Sistema Sexagesimal**. Cada tema tiene la teoría explicada, ejemplos resueltos paso a paso y ejercicios con sus soluciones. Recordá: en el sistema sexagesimal no usamos números con coma. Todos los datos están elegidos para que el resultado te dé siempre exacto.
## El sistema sexagesimal
T: El **Sistema Sexagesimal** es un sistema de numeración en **base 60**: se usa para medir ángulos (grados, minutos y segundos) y también el tiempo (horas, minutos y segundos).
T: Las unidades, de mayor a menor, son: el **grado** (°), el **minuto** (') y el **segundo** ("). Cada unidad equivale a 60 de la unidad siguiente (más chica).
TB: Unidad|Equivale a|Símbolo ;; 1 grado|60 minutos|1° = 60' ;; 1 minuto|60 segundos|1' = 60" ;; 1 grado|3.600 segundos|1° = 3.600"
T: **Atención:** a diferencia de los números decimales, en el sistema sexagesimal nunca usamos coma. Cuando los minutos o los segundos llegan a 60, se "agrupan" en una unidad más grande (igual que cuando los segundos del reloj llegan a 60 y pasa un minuto).
X: Completá cada equivalencia.
I: 2° = ___ ' || 2° = 120'
I: 4° = ___ " || 4° = 14.400"
I: 180' = ___ ° || 180' = 3°
I: 7.200" = ___ ° || 7.200" = 2°
I: 3' = ___ " || 3' = 180"
I: 300" = ___ ' || 300" = 5'
I: 5° = ___ ' || 5° = 300'
I: 600' = ___ ° || 600' = 10°
## Pasaje de unidades
R: De grados, minutos y segundos a segundos :: multiplicamos los grados por 3.600, los minutos por 60, y sumamos todo junto con los segundos que ya había.
R: De segundos a grados, minutos y segundos :: dividimos el total de segundos por 3.600: el cociente son los grados. El resto lo dividimos por 60: ese cociente son los minutos, y lo que sobra son los segundos.
E: de grados, minutos y segundos a segundos
Q: 15° 23' 40" → ¿cuántos segundos?
P: Multiplicamos los grados por 3.600: \(15\cdot 3600 = 54000\)
P: Multiplicamos los minutos por 60: \(23\cdot 60 = 1380\)
P: Sumamos todo junto con los segundos que ya estaban: \(54000 + 1380 + 40 = 55420\)
A: 15° 23' 40" = 55.420"
E: de segundos a grados, minutos y segundos
Q: 42.760" → ¿a cuántos grados, minutos y segundos equivale?
P: Dividimos el total por 3.600 para obtener los grados: \(42760 : 3600 = 11\) y sobran 3.160 (porque \(11\cdot 3600 = 39600\) y \(42760 - 39600 = 3160\)).
P: Ese resto lo dividimos por 60 para obtener los minutos: \(3160 : 60 = 52\) y sobran 40 (porque \(52\cdot 60 = 3120\) y \(3160 - 3120 = 40\)).
P: Lo que queda (40) son los segundos.
A: 42.760" = 11° 52' 40"
X: Convertí cada medida a segundos.
I: 22° 17' 35" || 80.255"
I: 9° 48' 52" || 35.332"
I: 31° 6' 28" || 111.988"
I: 18° 54' 19" || 68.059"
X: Convertí cada cantidad de segundos a grados, minutos y segundos.
I: 67.384" || 18° 43' 4"
I: 29.045" || 8° 4' 5"
I: 51.612" || 14° 20' 12"
I: 83.920" || 23° 18' 40"
## Suma y resta sexagesimal
R: Para sumar :: sumamos por separado grados con grados, minutos con minutos y segundos con segundos. Si los segundos llegan a 60 o más, les restamos 60 y **se lleva** 1 minuto. Lo mismo con los minutos: si llegan a 60 o más, se lleva 1 grado.
R: Para restar :: restamos por separado. Si en los segundos o en los minutos el número de arriba es más chico que el de abajo, **pedimos prestado** 1 a la unidad siguiente (1 minuto = 60 segundos más; 1 grado = 60 minutos más).
T: **Atención:** siempre resolvemos de derecha a izquierda: primero los segundos, después los minutos y por último los grados, igual que en cualquier cuenta en columna.
E: suma con "se lleva"
Q: 14° 38' 47" + 21° 46' 59"
P: Sumamos los segundos: \(47 + 59 = 106\). Como 106 es 60 o más, nos quedamos con \(106 - 60 = 46\)" y se lleva 1 minuto.
P: Sumamos los minutos (con el que se llevó): \(38 + 46 + 1 = 85\). Como 85 es 60 o más, nos quedamos con \(85 - 60 = 25\)' y se lleva 1 grado.
P: Sumamos los grados (con el que se llevó): \(14 + 21 + 1 = 36\)°. Así queda la cuenta parada: {tb: |°|'|" ;; |14|38|47 ;; +|21|46|59 ;; se lleva|+1|+1| ;; total|36|85|106 ;; |36°|85 − 60 = 25'|106 − 60 = 46":tb}
A: 36° 25' 46"
E: resta pidiendo prestado
Q: 42° 15' 28" − 17° 38' 49"
P: En los segundos, 28 es menor que 49: pedimos prestado 1 minuto (= 60 segundos): \(28 + 60 = 88\). Ahora: \(88 - 49 = 39\)".
P: Como pedimos prestado, los minutos bajan a 14 (15 − 1). En los minutos, 14 es menor que 38: pedimos prestado 1 grado (= 60 minutos): \(14 + 60 = 74\). Ahora: \(74 - 38 = 36\)'.
P: Como pedimos prestado, los grados bajan a 41 (42 − 1): \(41 - 17 = 24\)°. Así queda la cuenta parada: {tb: |°|'|" ;; después de pedir prestado|41|74|88 ;; |42|15|28 ;; −|17|38|49 ;; resultado|24°|36'|39":tb}
A: 24° 36' 39"
X: Resolvé cada suma.
I: 16° 47' 38" + 23° 58' 51" || 40° 46' 29"
I: 9° 54' 47" + 31° 19' 36" || 41° 14' 23"
I: 27° 36' 58" + 14° 47' 44" || 42° 24' 42"
I: 19° 45' 39" + 26° 58' 47" || 46° 44' 26"
X: Resolvé cada resta.
I: 38° 24' 17" − 15° 47' 38" || 22° 36' 39"
I: 51° 12' 34" − 26° 45' 59" || 24° 26' 35"
I: 44° 8' 23" − 19° 36' 47" || 24° 31' 36"
I: 67° 31' 15" − 38° 54' 38" || 28° 36' 37"
## Multiplicación sexagesimal
T: Multiplicamos por separado los grados, los minutos y los segundos por el número, **empezando siempre por los segundos**.
T: Si el resultado de los segundos es 60 o más, lo dividimos por 60: el cociente **se lleva** a los minutos y el resto queda como segundos. Hacemos lo mismo con los minutos: si dan 60 o más (con lo que se llevó), el cociente se lleva a los grados y el resto queda como minutos.
T: **Atención:** el orden es muy importante: primero segundos, después minutos y por último grados, nunca al revés.
E: multiplicación con "se lleva"
Q: 8° 27' 38" · 5
P: Multiplicamos los segundos: \(38\cdot 5 = 190\). Como es 60 o más, dividimos: \(190 : 60 = 3\) y sobran 10. Quedan 10" y se llevan 3 minutos.
P: Multiplicamos los minutos y sumamos lo que se llevó: \(27\cdot 5 + 3 = 135 + 3 = 138\). Dividimos: \(138 : 60 = 2\) y sobran 18. Quedan 18' y se llevan 2 grados.
P: Multiplicamos los grados y sumamos lo que se llevó: \(8\cdot 5 + 2 = 40 + 2 = 42\)°. Así queda la cuenta parada: {tb: |°|'|" ;; |8 · 5|27 · 5|38 · 5 ;; se lleva|+2|+3| ;; total|42|138|190 ;; |42°|138 − 120 = 18'|190 − 180 = 10":tb}
A: 42° 18' 10"
X: Resolvé cada multiplicación.
I: 6° 38' 47" · 4 || 26° 35' 8"
I: 11° 24' 36" · 3 || 34° 13' 48"
I: 5° 47' 58" · 6 || 34° 47' 48"
I: 9° 16' 42" · 7 || 64° 56' 54"
I: 4° 52' 39" · 8 || 39° 1' 12"
I: 7° 34' 26" · 9 || 68° 9' 54"
I: 13° 28' 47" · 3 || 40° 26' 21"
I: 3° 49' 38" · 5 || 19° 8' 10"
## División sexagesimal exacta
T: Empezamos siempre **por los grados**: los dividimos por el número. El cociente son los grados del resultado; si sobra un resto, lo convertimos a minutos (· 60) y se lo sumamos a los minutos que ya había.
T: Dividimos esa nueva cantidad de minutos. El cociente son los minutos del resultado; si sobra un resto, lo convertimos a segundos (· 60) y se lo sumamos a los segundos que ya había. Por último dividimos los segundos: en 1.º año esta división siempre da resto 0 (exacta).
T: **Atención:** el orden es al revés que en la multiplicación: acá empezamos por los grados y terminamos en los segundos, "bajando" el resto a la unidad siguiente, igual que en una división común.
E: división exacta, bajando el resto
Q: 38° 19' 28" : 4
P: Dividimos los grados: \(38 : 4 = 9\) y sobran 2 (porque \(9\cdot 4 = 36\) y \(38 - 36 = 2\)).
P: Convertimos el resto a minutos y lo sumamos a los minutos que había: 2° = 120', y \(120 + 19 = 139\)'.
P: Dividimos los minutos: \(139 : 4 = 34\) y sobran 3 (porque \(34\cdot 4 = 136\) y \(139 - 136 = 3\)).
P: Convertimos el resto a segundos y lo sumamos a los segundos que había: 3' = 180", y \(180 + 28 = 208\)".
P: Dividimos los segundos: \(208 : 4 = 52\) y sobra 0. ¡Exacto!
A: 9° 34' 52"
X: Resolvé cada división (todas dan exactas).
I: 21° 56' 12" : 3 || 7° 18' 44"
I: 58° 33' 5" : 5 || 11° 42' 37"
I: 27° 33' 52" : 4 || 6° 53' 28"
I: 92° 45' 54" : 6 || 15° 27' 39"
I: 61° 13' 57" : 7 || 8° 44' 51"
I: 24° 33' 8" : 2 || 12° 16' 34"
I: 45° 1' 36" : 8 || 5° 37' 42"
I: 88° 55' 3" : 9 || 9° 52' 47"

# an1 | Unidad 3 | Ángulos
> Para repasar y practicar **Ángulos**. Cada tema tiene la teoría explicada con dibujos, ejemplos resueltos paso a paso y ejercicios con sus soluciones. En el último tema vas a ver, paso a paso, cómo se traza la mediatriz de un segmento y la bisectriz de un ángulo con regla y compás.
## Tipos de ángulo
T: ¿Cómo se clasifican los ángulos según su amplitud?
R: Ángulo agudo :: mide **menos de 90°**.
R: Ángulo recto :: mide **exactamente 90°**. Se marca siempre con un cuadradito en el vértice.
R: Ángulo obtuso :: mide **más de 90° y menos de 180°**.
R: Ángulo llano :: mide **exactamente 180°**. Sus dos lados forman una línea recta.
T: {geo:150,95 | 1:ry 25,80,135,80 | 1:ry 25,80,86.1,7.2 | 1:an 25,80,0,50,24,38 50° | 1:tx 75,89 Agudo (< 90°)}{geo:150,95 | 1:ry 25,80,135,80 | 1:ry 25,80,25,-15 | 1:ra 25,80,0,14 | 1:tx 75,89 Recto (= 90°)}{geo:150,95 | 1:ry 75,80,145,80 | 1:ry 75,80,13.9,7.2 | 1:an 75,80,0,130,24,36 130° | 1:tx 75,89 Obtuso}{geo:150,95 | 1:ln 10,70,140,70 | 1:pt 75,70,0,0 | 1:an 75,70,0,180,24,36 180° | 1:tx 75,89 Llano (= 180°)}
T: **Atención:** cuanto mayor es el número de grados, más "abierto" está el ángulo. 90° y 180° son los dos valores "frontera" que separan a las demás categorías.
X: Clasificá cada ángulo (agudo, recto, obtuso o llano).
I: 35° || Agudo
I: 90° || Recto
I: 170° || Obtuso
I: 62° || Agudo
I: 180° || Llano
I: 115° || Obtuso
I: 8° || Agudo
I: 179° || Obtuso
## Pares de ángulos
R: Complementarios :: dos ángulos son complementarios cuando, sumados, dan **90°**.
R: Suplementarios :: dos ángulos son suplementarios cuando, sumados, dan **180°**.
R: Opuestos por el vértice :: se forman cuando dos rectas se cruzan. Los dos ángulos "cruzados" (uno frente al otro) son siempre **iguales**.
R: Adyacentes (o consecutivos) :: comparten el vértice y un lado, y están "uno al lado del otro".
T: {geo:170,120 | 1:ry 25,95,155,95 | 1:ry 25,95,25,8 | 1:ry 25,95,123.3,26.2 | 1:ra 25,95,0,12 | 1:an 25,95,0,35,40,56 35° | 1:anb 25,95,35,90,30,46 55° | 1:tx 92,112 Complementarios}{geo:190,100 | 1:ln 10,75,180,75 | 1:ry 95,75,122.4,-0.2 | 1:an 95,75,0,70,26,42 70° | 1:anb 95,75,70,180,22,40 110° | 1:tx 95,94 Suplementarios}{geo:170,130 | 1:ln 30,105,140,15 | 1:ln 30,15,140,105 | 1:an 85,60,-39,39,26,42 65° | 1:an 85,60,141,219,26,42 65° | 1:anb 85,60,39,141,18,32 115° | 1:anb 85,60,219,321,18,32 115° | 1:tx 85,123 Opuestos: son iguales}
E: complemento y suplemento
Q: ¿Cuál es el complemento de 38°? ¿Y el suplemento de 112°?
P: Para hallar el **complemento**, restamos el ángulo a 90°: 90° − 38° = 52°.
P: Para hallar el **suplemento**, restamos el ángulo a 180°: 180° − 112° = 68°.
A: El complemento de 38° es 52° y el suplemento de 112° es 68°.
X: Hallá el complemento de cada ángulo.
I: 15° || 90° − 15° = 75°
I: 47° || 90° − 47° = 43°
I: 73° || 90° − 73° = 17°
I: 82° || 90° − 82° = 8°
X: Hallá el suplemento de cada ángulo.
I: 35° || 180° − 35° = 145°
I: 98° || 180° − 98° = 82°
I: 124° || 180° − 124° = 56°
I: 167° || 180° − 167° = 13°
## Ángulo recto dividido por una semirrecta
T: {geo:260,200 | 1:ln 15,100,245,100 | 1:ln 130,190,130,10 | 1:ln 25.8,148.6,234.2,51.4 | 1:pt 130,100,0,0 | 1:an 130,100,0,25,44,60 α | 1:anb 130,100,25,90,58,74 ε | 1:ang 130,100,205,270,58,76 ω | 1:ra 130,100,270,13 | 1:txr 152,124 π}
R: \(\hat{\alpha} + \hat{\varepsilon} = 90°\) :: cuando una semirrecta divide a un ángulo recto en dos partes, esas dos partes son **complementarias**.
R: \(\hat{\omega} = \hat{\varepsilon}\) :: \(\hat{\omega}\) es **opuesto por el vértice** a \(\hat{\varepsilon}\) (se forma al prolongar la semirrecta hacia el otro lado).
R: \(\hat{\pi} = 90°\) :: \(\hat{\pi}\) es uno de los ángulos rectos "completos" de la figura (no está dividido).
E: hallar x y los 4 ángulos
Q: \(\hat{\alpha} = 2x + 8°\) y \(\hat{\varepsilon} = 7x + 10°\)
P: \(\hat{\alpha}\) y \(\hat{\varepsilon}\) forman el ángulo recto, entonces suman 90°: \((2x + 8°) + (7x + 10°) = 90°\)
P: Resolvemos la ecuación: \(9x + 18° = 90°\), \(9x = 72°\), \(x = 8\)
P: Calculamos: \(\hat{\alpha} = 2\cdot 8 + 8° = 24°\) y \(\hat{\varepsilon} = 7\cdot 8 + 10° = 66°\). Verificamos: 24° + 66° = 90° ✓
P: \(\hat{\omega}\) es opuesto por el vértice a \(\hat{\varepsilon}\): \(\hat{\omega} = 66°\). Y \(\hat{\pi}\) es un ángulo recto completo: \(\hat{\pi} = 90°\).
A: \(x = 8\); \(\hat{\alpha} = 24°\), \(\hat{\varepsilon} = 66°\), \(\hat{\omega} = 66°\), \(\hat{\pi} = 90°\)
G: geo 260,200 | 1:ln 15,100,245,100 | 1:ln 130,190,130,10 | 1:ln 25.8,148.6,234.2,51.4 | 1:pt 130,100,0,0 | 1:an 130,100,0,25,44,60 2x + 8° | 1:anb 130,100,25,90,58,74 7x + 10° | 4:ang 130,100,205,270,58,76 ω | 4:ra 130,100,270,13 | 4:txr 152,124 π
X: En cada caso, hallá x y los 4 ángulos (\(\hat{\alpha}\), \(\hat{\varepsilon}\), \(\hat{\omega}\) y \(\hat{\pi}\)), usando la figura de arriba.
I: \(\hat{\alpha} = 8x + 3°\) y \(\hat{\varepsilon} = 2x + 17°\) || \((8x + 3°) + (2x + 17°) = 90°\), \(x = 7\). \(\hat{\alpha} = 59°\), \(\hat{\varepsilon} = 31°\), \(\hat{\omega} = 31°\), \(\hat{\pi} = 90°\)
I: \(\hat{\alpha} = 4x + 16°\) y \(\hat{\varepsilon} = 5x + 29°\) || \((4x + 16°) + (5x + 29°) = 90°\), \(x = 5\). \(\hat{\alpha} = 36°\), \(\hat{\varepsilon} = 54°\), \(\hat{\omega} = 54°\), \(\hat{\pi} = 90°\)
I: \(\hat{\alpha} = 7x + 25°\) y \(\hat{\varepsilon} = 8x + 5°\) || \((7x + 25°) + (8x + 5°) = 90°\), \(x = 4\). \(\hat{\alpha} = 53°\), \(\hat{\varepsilon} = 37°\), \(\hat{\omega} = 37°\), \(\hat{\pi} = 90°\)
I: \(\hat{\alpha} = 7x + 4°\) y \(\hat{\varepsilon} = 3x + 26°\) || \((7x + 4°) + (3x + 26°) = 90°\), \(x = 6\). \(\hat{\alpha} = 46°\), \(\hat{\varepsilon} = 44°\), \(\hat{\omega} = 44°\), \(\hat{\pi} = 90°\)
I: \(\hat{\alpha} = 4x + 1°\) y \(\hat{\varepsilon} = 2x + 17°\) || \((4x + 1°) + (2x + 17°) = 90°\), \(x = 12\). \(\hat{\alpha} = 49°\), \(\hat{\varepsilon} = 41°\), \(\hat{\omega} = 41°\), \(\hat{\pi} = 90°\)
I: \(\hat{\alpha} = 3x + 11°\) y \(\hat{\varepsilon} = 2x + 14°\) || \((3x + 11°) + (2x + 14°) = 90°\), \(x = 13\). \(\hat{\alpha} = 50°\), \(\hat{\varepsilon} = 40°\), \(\hat{\omega} = 40°\), \(\hat{\pi} = 90°\)
## Ángulos opuestos por el vértice
T: {geo:260,200 | 1:ln 157.2,201.4,102.8,-1.4 | 1:ln 39.1,152.5,220.9,47.5 | 1:pt 130,100,0,0 | 1:ano 130,100,30,105,34,52 ω | 1:anb 130,100,210,285,34,52 θ | 1:an 130,100,105,210,26,44 π | 1:ang 130,100,285,390,26,44 ε}
R: \(\hat{\omega} = \hat{\theta}\) :: dos rectas que se cruzan forman 4 ángulos. Los ángulos **opuestos por el vértice** son iguales.
R: \(\hat{\pi} = 180° - \hat{\omega}\) :: los ángulos que están "uno al lado del otro" (adyacentes) son **suplementarios**: suman 180°.
R: \(\hat{\varepsilon} = \hat{\pi}\) :: \(\hat{\pi}\) y \(\hat{\varepsilon}\) también son opuestos por el vértice.
E: hallar x y los 4 ángulos
Q: \(\hat{\omega} = 4x + 27°\) y \(\hat{\theta} = 6x + 15°\)
P: \(\hat{\omega}\) y \(\hat{\theta}\) son opuestos por el vértice, entonces son iguales: \(4x + 27° = 6x + 15°\)
P: Resolvemos la ecuación: \(27° - 15° = 6x - 4x\), \(12° = 2x\), \(x = 6\)
P: Calculamos: \(\hat{\omega} = 4\cdot 6 + 27° = 51°\) y \(\hat{\theta} = 6\cdot 6 + 15° = 51°\). Son iguales ✓
P: \(\hat{\pi}\) es adyacente a \(\hat{\omega}\) (suplementario): \(\hat{\pi} = 180° - 51° = 129°\). Y \(\hat{\varepsilon}\), opuesto por el vértice a \(\hat{\pi}\): \(\hat{\varepsilon} = 129°\).
A: \(x = 6\); \(\hat{\omega} = 51°\), \(\hat{\theta} = 51°\), \(\hat{\pi} = 129°\), \(\hat{\varepsilon} = 129°\)
G: geo 260,200 | 1:ln 157.2,201.4,102.8,-1.4 | 1:ln 39.1,152.5,220.9,47.5 | 1:pt 130,100,0,0 | 1:ano 130,100,30,105,34,52 4x + 27° | 1:anb 130,100,210,285,34,52 6x + 15° | 4:an 130,100,105,210,26,44 π | 4:ang 130,100,285,390,26,44 ε
X: En cada caso, hallá x y los 4 ángulos (\(\hat{\omega}\), \(\hat{\theta}\), \(\hat{\pi}\) y \(\hat{\varepsilon}\)), usando la figura de arriba.
I: \(\hat{\omega} = 8x + 7°\) y \(\hat{\theta} = 7x + 16°\) || \(8x + 7° = 7x + 16°\), \(x = 9\). \(\hat{\omega} = \hat{\theta} = 79°\), \(\hat{\pi} = \hat{\varepsilon} = 101°\)
I: \(\hat{\omega} = 7x + 4°\) y \(\hat{\theta} = 6x + 16°\) || \(7x + 4° = 6x + 16°\), \(x = 12\). \(\hat{\omega} = \hat{\theta} = 88°\), \(\hat{\pi} = \hat{\varepsilon} = 92°\)
I: \(\hat{\omega} = 8x + 14°\) y \(\hat{\theta} = 7x + 24°\) || \(8x + 14° = 7x + 24°\), \(x = 10\). \(\hat{\omega} = \hat{\theta} = 94°\), \(\hat{\pi} = \hat{\varepsilon} = 86°\)
I: \(\hat{\omega} = 3x + 23°\) y \(\hat{\theta} = 4x + 18°\) || \(3x + 23° = 4x + 18°\), \(x = 5\). \(\hat{\omega} = \hat{\theta} = 38°\), \(\hat{\pi} = \hat{\varepsilon} = 142°\)
I: \(\hat{\omega} = 3x + 18°\) y \(\hat{\theta} = 2x + 33°\) || \(3x + 18° = 2x + 33°\), \(x = 15\). \(\hat{\omega} = \hat{\theta} = 63°\), \(\hat{\pi} = \hat{\varepsilon} = 117°\)
I: \(\hat{\omega} = 5x + 20°\) y \(\hat{\theta} = 4x + 24°\) || \(5x + 20° = 4x + 24°\), \(x = 4\). \(\hat{\omega} = \hat{\theta} = 40°\), \(\hat{\pi} = \hat{\varepsilon} = 140°\)
## Construcciones: mediatriz y bisectriz
T: La **mediatriz** de un segmento AB es la recta **perpendicular** a AB que pasa exactamente por su **punto medio**. Todos los puntos de la mediatriz están a la misma distancia de A que de B.
E: trazar la mediatriz de un segmento
Q: Trazá la mediatriz del segmento AB (tocá **Siguiente paso** para ver cómo se arma el dibujo).
P: Trazamos el segmento AB.
P: Con el compás en A, con una abertura **mayor que la mitad** de AB, trazamos un arco arriba y otro abajo del segmento.
P: Con la **misma abertura**, ahora con el compás en B, trazamos otro arco que corte a los anteriores en dos puntos.
P: Unimos esos dos puntos con la regla: esa recta es la **mediatriz**. Pasa por el punto medio M y forma 90° con AB.
A: La mediatriz corta a AB en su punto medio M, formando un ángulo recto.
G: geo 260,215 | 1:sgb 40,110,220,110 | 1:pt 40,110,-10,-10 A | 1:pt 220,110,8,-10 B | 2:ca 40,110,110,20,60 | 2:ca 40,110,110,-60,-20 | 3:ca 220,110,110,120,160 | 3:ca 220,110,110,200,240 | 4:ln 130,18,130,202 | 4:pt 130,46.8,10,-6  | 4:pt 130,173.2,10,6  | 4:pt 130,110,10,14 M | 4:ra 130,110,0,11
T: La **bisectriz** de un ángulo es la semirrecta que sale del vértice y lo divide en **dos partes iguales**. Todos los puntos de la bisectriz están a la misma distancia de los dos lados del ángulo.
E: trazar la bisectriz de un ángulo
Q: Trazá la bisectriz del ángulo de vértice O (tocá **Siguiente paso** para ver cómo se arma el dibujo).
P: Tenemos el ángulo que queremos dividir, con vértice O.
P: Con el compás en O, trazamos un arco que corte a los dos lados del ángulo (puntos P y Q).
P: Con la misma abertura (o una mayor), trazamos arcos desde P y desde Q que se corten en un punto R, dentro del ángulo.
P: Unimos O con R: esa semirrecta es la **bisectriz**. Divide al ángulo en dos partes iguales.
A: La bisectriz divide al ángulo en dos ángulos iguales.
G: geo 260,170 | 1:ry 40,150,245,150 | 1:ry 40,150,108.4,-37.9 | 1:pt 40,150,-12,4 O | 2:ca 40,150,90,-8,78 | 2:pt 130,150,4,16 P | 2:pt 70.8,65.4,-14,-2 Q | 3:ca 130,150,80,58,92 | 3:ca 70.8,65.4,80,-22,12 | 3:pt 150.4,72.7,10,-6 R | 4:sgb 40,150,216.1,26.7 | 4:an 40,150,0,35,46 | 4:anb 40,150,35,70,56
X: Trazá en tu carpeta, con regla y compás. Para autocorregirte, medí con la regla y el transportador.
I: La mediatriz de un segmento AB de 8 cm. || El punto medio M tiene que quedar a 4 cm de A y de B, y la mediatriz tiene que formar 90° con AB.
I: La mediatriz de un segmento AB de 6 cm. || M tiene que quedar a 3 cm de cada extremo, con el ángulo de 90° marcado.
I: La bisectriz de un ángulo de 56°. || La bisectriz tiene que dejar dos partes de 28° cada una. Es un ángulo agudo.
I: La bisectriz de un ángulo de 130°. || La bisectriz tiene que dejar dos partes de 65° cada una. Es un ángulo obtuso.

# tr1 | Unidad 3 | Triángulos
> Para repasar y practicar **Triángulos**: cómo se clasifican (según sus lados y según sus ángulos), las propiedades de sus ángulos (con ecuaciones) y cómo se construyen con regla, compás y transportador. Cada tema tiene la teoría con dibujos, ejemplos resueltos paso a paso y ejercicios con sus soluciones.
## Elementos y clasificación de triángulos
T: Un triángulo tiene **3 vértices** (los puntos donde se encuentran los lados), **3 lados** (los segmentos que los unen) y **3 ángulos interiores** (uno en cada vértice). Se nombra con las 3 letras de sus vértices (por ejemplo, triángulo abc), y cada ángulo interior se nombra con un "sombrero" sobre la letra del vértice: \(\hat{a}\), \(\hat{b}\), \(\hat{c}\).
H: Según sus lados
R: Equilátero :: tiene sus **3 lados iguales** (y sus 3 ángulos también son iguales, de 60° cada uno).
R: Isósceles :: tiene **2 lados iguales** (y el tercero distinto). Los dos ángulos opuestos a los lados iguales también son iguales entre sí.
R: Escaleno :: tiene sus **3 lados distintos** (y sus 3 ángulos también son distintos).
T: {geo:170,130 | 1:pg 30,105,140,105,85,9.7 | 1:tk 30,105,140,105,1 | 1:tk 140,105,85,9.7,1 | 1:tk 85,9.7,30,105,1 | 1:tx 85,122 Equilátero}{geo:170,130 | 1:pg 30,105,140,105,85,30 | 1:tk 140,105,85,30,2 | 1:tk 85,30,30,105,2 | 1:tx 85,122 Isósceles}{geo:170,130 | 1:pg 20,105,150,105,55,35 | 1:tk 20,105,150,105,1 | 1:tk 150,105,55,35,2 | 1:tk 55,35,20,105,3 | 1:tx 85,122 Escaleno}
H: Según sus ángulos
R: Acutángulo :: sus **3 ángulos son agudos** (menores que 90°).
R: Rectángulo :: tiene **un ángulo recto** (de 90°, marcado con un cuadradito). Los otros dos son agudos.
R: Obtusángulo :: tiene **un ángulo obtuso** (mayor que 90°). Los otros dos son agudos.
T: {geo:170,130 | 1:pg 25,105,145,105,95,25 | 1:an 25,105,0,48.8,18 | 1:an 145,105,122,180,18 | 1:an 95,25,228.8,302,18 | 1:tx 85,122 Acutángulo}{geo:170,130 | 1:pg 30,105,150,105,30,35 | 1:ra 30,105,0,13 | 1:tx 85,122 Rectángulo}{geo:170,130 | 1:pg 15,105,155,105,45,60 | 1:an 45,60,236.3,337.8,16 | 1:tx 85,122 Obtusángulo}
T: **Atención:** un triángulo nunca puede tener dos ángulos rectos, ni dos obtusos, ni un recto y un obtuso juntos: la suma de los 3 ángulos interiores siempre es 180°, así que si uno ya mide 90° o más, los otros dos tienen que ser agudos.
E: clasificar un triángulo por sus lados y por sus ángulos
Q: Triángulo def, isósceles (df = ef = 8 cm), con el ángulo entre los lados iguales \(\hat{f} = 108°\). Clasificalo y hallá \(\hat{d}\) y \(\hat{e}\).
P: Por sus lados: como dos lados son iguales (df = ef) y el tercero es distinto, es **isósceles**.
P: Los ángulos opuestos a los lados iguales también son iguales: \(\hat{d} = \hat{e}\).
P: La suma de los ángulos interiores es 180°: \(\hat{d} + \hat{e} = 180° - 108° = 72°\).
P: Como \(\hat{d} = \hat{e}\), repartimos 72° en dos partes iguales: \(\hat{d} = \hat{e} = 72° : 2 = 36°\).
P: Por sus ángulos: como \(\hat{f} = 108°\) es mayor que 90°, es **obtusángulo**.
A: Isósceles y obtusángulo; \(\hat{d} = \hat{e} = 36°\), \(\hat{f} = 108°\)
G: geo 240,145 | 1:pg 30,125,210,125,120,59.6 | 1:pt 30,125,-14.6,3.5 d | 1:pt 210,125,14.6,3.5 e | 1:pt 120,59.6,0,-15 f | 1:ang 120,59.6,216,324,22,38 108° | 1:tk 210,125,120,59.6,1 | 1:tk 120,59.6,30,125,1 | 4:an 30,125,0,36,34,50 36° | 4:an 210,125,144,180,34,50 36°
X: Clasificá cada triángulo según sus lados y según sus ángulos.
I: Lados: 6 cm, 6 cm y 6 cm. Ángulo marcado: 60°. || Equilátero y acutángulo (los 3 ángulos son de 60°).
I: Lados iguales de 5 cm, ángulo entre ellos de 112°. || Isósceles y obtusángulo (los otros dos ángulos miden 34° cada uno).
I: Lados: 6 cm, 8 cm y 10 cm. Ángulo marcado (entre los lados de 6 y 8 cm): 90°. || Escaleno y rectángulo.
I: Lados iguales de 7 cm, ángulo entre ellos de 50°. || Isósceles y acutángulo (los otros dos ángulos miden 65° cada uno).
I: Lados de 5 cm y 9 cm, con un ángulo entre ellos de 100°. || Escaleno y obtusángulo.
I: Lados iguales de 7 cm, ángulo entre ellos de 90°. || Isósceles y rectángulo (los otros dos ángulos miden 45° cada uno).
## Propiedades de los ángulos de un triángulo
H: Suma de los ángulos interiores
T: En todo triángulo, la suma de sus 3 ángulos interiores es siempre **180°**: \(\hat{a} + \hat{b} + \hat{c} = 180°\).
E: hallar x y los 3 ángulos
Q: \(\hat{a} = x + 10°\), \(\hat{b} = 2x + 15°\) y \(\hat{c} = 3x + 5°\)
P: Planteamos la propiedad: \((x + 10°) + (2x + 15°) + (3x + 5°) = 180°\)
P: Juntamos los términos semejantes: \(6x + 30° = 180°\)
P: Resolvemos: \(6x = 150°\), \(x = 25\)
P: Calculamos los ángulos: \(\hat{a} = 25 + 10° = 35°\); \(\hat{b} = 2\cdot 25 + 15° = 65°\); \(\hat{c} = 3\cdot 25 + 5° = 80°\)
P: Verificamos: 35° + 65° + 80° = 180° ✓
A: \(x = 25\); \(\hat{a} = 35°\), \(\hat{b} = 65°\), \(\hat{c} = 80°\)
G: geo 300,170 | 1:pg 25,150,275,150,170,20 | 1:pt 25,150,-14.2,4.7 a | 1:pt 275,150,14.1,5.2 b | 1:pt 170,20,2.3,-14.8 c | 1:an 25,150,0,41.9,26,62 x + 10° | 1:anb 275,150,128.9,180,26,62 2x + 15° | 1:ang 170,20,221.9,308.9,26,62 3x + 5°
X: Hallá x y los 3 ángulos (\(\hat{a}\), \(\hat{b}\) y \(\hat{c}\)).
I: \(\hat{a} = 2x\), \(\hat{b} = 3x\), \(\hat{c} = 7x\) || \(12x = 180°\), \(x = 15\). \(\hat{a} = 30°\), \(\hat{b} = 45°\), \(\hat{c} = 105°\)
I: \(\hat{a} = x + 5°\), \(\hat{b} = 2x + 10°\), \(\hat{c} = 3x + 15°\) || \(6x + 30° = 180°\), \(x = 25\). \(\hat{a} = 30°\), \(\hat{b} = 60°\), \(\hat{c} = 90°\)
I: \(\hat{a} = 4x\), \(\hat{b} = 2x + 6°\), \(\hat{c} = 3x + 12°\) || \(9x + 18° = 180°\), \(x = 18\). \(\hat{a} = 72°\), \(\hat{b} = 42°\), \(\hat{c} = 66°\)
H: Ángulo exterior de un triángulo
T: Si prolongamos un lado del triángulo más allá de un vértice, se forma un **ángulo exterior** en ese vértice.
R: Ángulo exterior :: es igual a la **suma de los dos ángulos interiores no adyacentes** (los que no están en ese vértice).
R: Ángulo exterior y ángulo interior del mismo vértice :: son **suplementarios**: entre los dos suman 180°.
E: hallar x y los ángulos
Q: Ángulo exterior en l = 130°, \(\hat{j} = 3x + 10°\) y \(\hat{k} = 2x + 20°\)
P: El ángulo exterior es igual a la suma de los dos ángulos no adyacentes: \((3x + 10°) + (2x + 20°) = 130°\)
P: Resolvemos: \(5x + 30° = 130°\), \(5x = 100°\), \(x = 20\)
P: Calculamos: \(\hat{j} = 3\cdot 20 + 10° = 70°\); \(\hat{k} = 2\cdot 20 + 20° = 60°\). Verificamos: 70° + 60° = 130° ✓
P: El ángulo interior en l es el suplemento del exterior: \(\hat{l} = 180° - 130° = 50°\). Chequeamos: 70° + 60° + 50° = 180° ✓
A: \(x = 20\); \(\hat{j} = 70°\), \(\hat{k} = 60°\), \(\hat{l} = 50°\)
G: geo 280,200 | 1:pg 30,185,250,185,130,55 | 1:pt 30,185,-13.9,5.6 j | 1:pt 250,185,14,5.4 k | 1:pt 130,55,-1.2,-15 l | 1:an 30,185,0,52.4,24,60 3x + 10° | 1:anb 250,185,132.7,180,24,60 2x + 20° | 1:ds 130,55,175,-3.5 | 1:ano 130,55,312.7,412.4,22,38 130° | 4:ang 130,55,232.4,312.7,22,38 50°
X: Hallá x, \(\hat{j}\), \(\hat{k}\) y el ángulo interior adyacente al ángulo exterior.
I: Ángulo exterior = 115°, \(\hat{j} = 2x + 5°\), \(\hat{k} = 3x + 10°\) || \(5x + 15° = 115°\), \(x = 20\). \(\hat{j} = 45°\), \(\hat{k} = 70°\), interior adyacente = 65°
I: Ángulo exterior = 140°, \(\hat{j} = 4x\), \(\hat{k} = 3x + 14°\) || \(7x + 14° = 140°\), \(x = 18\). \(\hat{j} = 72°\), \(\hat{k} = 68°\), interior adyacente = 40°
H: Desigualdad triangular
T: No cualquier terna de números puede ser los 3 lados de un triángulo: **cada lado tiene que ser menor que la suma de los otros dos**.
T: Por ejemplo, con lados de 3 cm, 4 cm y 9 cm **no** se puede construir un triángulo, porque 3 + 4 = 7, que es menor que 9: los dos lados cortos "no llegan" a cerrar la figura. {geo:240,110 | 1:sgb 20,85,220,85 | 1:pt 20,85,-6,14  | 1:pt 220,85,6,14  | 1:sg 20,85,57.9,30.9 | 1:sg 220,85,169.5,12.9 | 1:tx 120,100 9 cm | 1:txr 22.9,58 3 cm | 1:txr 214.8,49 4 cm | 1:txr 120,25 ¡no se cierra!}
T: Conviene revisarla **antes** de construir con compás, para no perder tiempo intentando construir un triángulo imposible.
X: ¿Se puede construir un triángulo con estos lados? Justificá.
I: 5 cm, 6 cm y 9 cm || **Sí**: 5 + 6 = 11, que es mayor que 9.
I: 4 cm, 5 cm y 10 cm || **No**: 4 + 5 = 9, que es menor que 10.
I: 6 cm, 7 cm y 8 cm || **Sí**: 6 + 7 = 13, que es mayor que 8.
I: 3 cm, 4 cm y 7 cm || **No**: 3 + 4 = 7, que no es mayor que 7 (los lados quedan "aplastados" sobre el tercero).
## Construcción de triángulos
T: Para construir un triángulo necesitás **regla, compás y transportador**. Según qué datos te dan, hay 3 casos:
R: Caso LLL :: se dan los **3 lados**.
R: Caso LAL :: se dan **2 lados y el ángulo que forman** (el ángulo comprendido).
R: Caso ALA :: se dan **1 lado y los 2 ángulos** que están en sus extremos.
T: Antes de construir por el caso LLL, revisá siempre la desigualdad triangular: si no se cumple, el triángulo no existe.
E: caso LLL (los 3 lados)
Q: Construí el triángulo ABC con AB = 7 cm, AC = 8 cm y BC = 6 cm.
P: Revisamos la desigualdad triangular: 7 + 8 > 6, 7 + 6 > 8 y 8 + 6 > 7. Se cumple en los 3 casos: el triángulo existe.
P: Trazamos AB = 7 cm con la regla.
P: Con el compás en A, abertura 8 cm (la medida de AC), trazamos un arco por encima del segmento.
P: Con el compás en B, abertura 6 cm (la medida de BC), trazamos otro arco que corte al anterior: ahí está C.
P: Unimos A con C y B con C con la regla.
A: Triángulo ABC construido (AB = 7 cm, AC = 8 cm, BC = 6 cm).
G: geo 240,215 | 1:txr 120,205 7 + 8 > 6 · 7 + 6 > 8 · 8 + 6 > 7 | 2:sgb 40,165,180,165 | 2:pt 40,165,-10,6 A | 2:pt 180,165,10,6 B | 2:txb 110,180 7 cm | 3:ca 40,165,160,32,62 | 4:ca 180,165,120,88,122 | 4:pt 150,48.8,8,-10 C | 5:sgb 40,165,150,48.8 | 5:sgb 180,165,150,48.8 | 5:txb 80,100 8 cm | 5:txb 182,105 6 cm
E: caso LAL (2 lados y el ángulo comprendido)
Q: Construí el triángulo ABC con AB = 6 cm, \(\hat{A} = 50°\) y AC = 8 cm.
P: Trazamos AB = 6 cm con la regla.
P: Con el transportador, marcamos un ángulo de 50° en el vértice A y trazamos una semirrecta en esa dirección.
P: Con el compás en A, abertura 8 cm, marcamos el punto C sobre esa semirrecta.
P: Unimos B con C con la regla y completamos el triángulo.
A: Triángulo ABC construido (AB = 6 cm, \(\hat{A} = 50°\), AC = 8 cm).
G: geo 240,200 | 1:sgb 40,170,160,170 | 1:pt 40,170,-10,6 A | 1:pt 160,170,10,6 B | 1:txb 100,187 6 cm | 2:ds 40,170,165.3,20.6 | 2:an 40,170,0,50,26,42 50° | 3:ca 40,170,160,40,60 | 3:pt 142.8,47.4,10,-8 C | 3:sgb 40,170,142.8,47.4 | 3:txb 70,105 8 cm | 4:sgb 160,170,142.8,47.4
E: caso ALA (1 lado y los 2 ángulos de sus extremos)
Q: Construí el triángulo ABC con AB = 7 cm, \(\hat{A} = 60°\) y \(\hat{B} = 55°\).
P: Trazamos AB = 7 cm con la regla.
P: Con el transportador, marcamos un ángulo de 60° en A y trazamos una semirrecta.
P: Con el transportador, marcamos un ángulo de 55° en B y trazamos otra semirrecta, del mismo lado que la anterior.
P: El punto donde se cruzan las dos semirrectas es C. Unimos para completar el triángulo.
A: Triángulo ABC construido (AB = 7 cm, \(\hat{A} = 60°\), \(\hat{B} = 55°\)). El tercer ángulo mide 180° − 60° − 55° = 65°.
G: geo 200,200 | 1:sgb 30,170,170,170 | 1:pt 30,170,-10,6 A | 1:pt 170,170,10,6 B | 1:txb 100,187 7 cm | 2:ds 30,170,117.5,18.4 | 2:an 30,170,0,60,24,40 60° | 3:ds 170,170,69.6,26.6 | 3:anb 170,170,125,180,24,40 55° | 4:pt 93.3,60.4,10,-8 C | 4:sgb 30,170,93.3,60.4 | 4:sgb 170,170,93.3,60.4
X: Construí en tu carpeta, con regla, compás y transportador. Para autocorregirte, medí con el transportador los ángulos que te quedaron.
I: Caso LLL: triángulo pqr con pq = 5 cm, qr = 9 cm y pr = 7 cm. || Cumple la desigualdad triangular (5 + 7 = 12 > 9), así que se puede construir. El ángulo mayor queda en p, opuesto al lado más largo (qr).
I: Caso LAL: triángulo stu con st = 5 cm, su = 9 cm y \(\hat{s} = 75°\) (ángulo comprendido). || Trazás st, marcás 75° en s, y sobre esa semirrecta marcás u a 9 cm de s. Unís t con u.
I: Caso ALA: triángulo vwx con vw = 6 cm, \(\hat{v} = 50°\) y \(\hat{w} = 70°\). || Trazás vw, marcás 50° en v y 70° en w. Donde se cruzan está x. El tercer ángulo, \(\hat{x}\), tiene que medir 60°.

# cu1 | Unidad 5 | Cuadriláteros
> Para repasar y practicar **Cuadriláteros**: cómo se clasifican según sus lados, sus diagonales y sus ángulos, y la propiedad de que la suma de sus ángulos interiores es 360°. Cada tema tiene la teoría con dibujos, ejemplos resueltos paso a paso y ejercicios con sus soluciones.
## Elementos y clasificación de cuadriláteros
T: Un cuadrilátero tiene **4 vértices**, **4 lados** y **4 ángulos interiores**. Se nombra con las 4 letras de sus vértices, en orden (por ejemplo, abcd). Las **diagonales** son los segmentos que unen dos vértices que no son consecutivos: en abcd, las diagonales son ac y bd.
T: Se clasifican en 3 grandes familias según cuántos pares de **lados paralelos** tienen: **trapezoides** (ningún par paralelo), **trapecios** (un par paralelo) y **paralelogramos** (los dos pares paralelos).
TB: Familia|Cuadrilátero|Lados|Diagonales|Ángulos ;; Trapezoides (0 pares paralelos)|Trapezoide|Ningún par paralelo; ningún par de lados consecutivos iguales|Sin propiedad especial|Sin propiedad especial ;; |Romboide|Ningún par paralelo; 2 pares de lados consecutivos iguales|La diagonal principal es mediatriz de la otra|1 par de ángulos opuestos iguales ;; Trapecios (1 par paralelo)|Trapecio escaleno|1 par paralelo (bases distintas); los no paralelos distintos|Distintas entre sí|Sin propiedad especial ;; |Trapecio isósceles|1 par paralelo; los no paralelos iguales|Iguales entre sí|Iguales los adyacentes a cada base ;; |Trapecio rectángulo|1 par paralelo; un lado no paralelo perpendicular a las bases|Distintas entre sí|2 ángulos rectos ;; Paralelogramos (2 pares paralelos)|Rombo|4 lados iguales|Perpendiculares; se cortan en el punto medio|Opuestos iguales (no rectos) ;; |Paralelogramo|Lados opuestos iguales (no los 4 iguales)|Se cortan en el punto medio (no son iguales ni perpendiculares)|Opuestos iguales (no rectos) ;; |Rectángulo|Lados opuestos iguales (no los 4 iguales)|Iguales; se cortan en el punto medio|4 ángulos rectos ;; |Cuadrado|4 lados iguales|Iguales y perpendiculares; se cortan en el punto medio|4 ángulos rectos
H: Trapezoides (ningún par de lados paralelos)
T: {geo:170,135 | 1:pg 25,100,150,108,135,30,60,20 | 1:tx 85,127 Trapezoide}{geo:170,135 | 1:pg 85,112,140,50,85,15,30,50 | 1:ds 85,112,85,15 | 1:ds 140,50,30,50 | 1:tk 85,112,140,50,1 | 1:tk 30,50,85,112,1 | 1:tk 140,50,85,15,2 | 1:tk 85,15,30,50,2 | 1:ra 85,50,270,9 | 1:tx 85,127 Romboide}
H: Trapecios (un par de lados paralelos)
T: {geo:170,135 | 1:pg 15,105,155,105,120,35,45,35 | 1:tx 85,127 Trapecio escaleno}{geo:170,135 | 1:pg 15,105,155,105,120,35,50,35 | 1:ds 15,105,120,35 | 1:ds 155,105,50,35 | 1:tk 155,105,120,35,1 | 1:tk 50,35,15,105,1 | 1:tx 85,127 Trapecio isósceles}{geo:170,135 | 1:pg 30,105,150,105,95,35,30,35 | 1:ra 30,105,0,11 | 1:ra 30,35,270,11 | 1:tx 85,127 Trapecio rectángulo}
H: Paralelogramos (los dos pares de lados paralelos)
T: {geo:170,135 | 1:pg 85,112,145,62,85,12,25,62 | 1:ds 85,112,85,12 | 1:ds 145,62,25,62 | 1:tk 85,112,145,62,1 | 1:tk 145,62,85,12,1 | 1:tk 85,12,25,62,1 | 1:tk 25,62,85,112,1 | 1:ra 85,62,0,9 | 1:tx 85,127 Rombo}{geo:170,135 | 1:pg 15,105,125,105,155,30,45,30 | 1:ds 15,105,155,30 | 1:ds 125,105,45,30 | 1:tk 15,105,125,105,1 | 1:tk 155,30,45,30,1 | 1:tk 125,105,155,30,2 | 1:tk 45,30,15,105,2 | 1:tx 85,127 Paralelogramo}{geo:170,135 | 1:pg 20,105,150,105,150,30,20,30 | 1:ds 20,105,150,30 | 1:ds 150,105,20,30 | 1:ra 20,105,0,11 | 1:ra 150,105,90,11 | 1:ra 150,30,180,11 | 1:ra 20,30,270,11 | 1:tx 85,127 Rectángulo}{geo:170,135 | 1:pg 45,110,125,110,125,30,45,30 | 1:ds 45,110,125,30 | 1:ds 125,110,45,30 | 1:tk 45,110,125,110,1 | 1:tk 125,110,125,30,1 | 1:tk 125,30,45,30,1 | 1:tk 45,30,45,110,1 | 1:ra 45,110,0,10 | 1:ra 125,110,90,10 | 1:ra 125,30,180,10 | 1:ra 45,30,270,10 | 1:ra 85,70,45,8 | 1:tx 85,127 Cuadrado}
X: Según las propiedades dadas, ¿de qué cuadrilátero se trata?
I: Ningún par de lados paralelos, ningún par de lados consecutivos iguales. || Trapezoide
I: 4 lados iguales, diagonales perpendiculares que se cortan en el punto medio, ángulos opuestos iguales que no son rectos. || Rombo
I: 2 pares de lados consecutivos iguales (sin ser los 4 iguales), una diagonal es mediatriz de la otra. || Romboide
I: 1 par de lados paralelos, los no paralelos iguales entre sí, diagonales iguales. || Trapecio isósceles
I: 2 pares de lados paralelos y opuestos iguales (sin ser los 4 lados iguales), diagonales iguales, 4 ángulos rectos. || Rectángulo
I: 1 par de lados paralelos, un lado no paralelo perpendicular a las bases. || Trapecio rectángulo
## Suma de los ángulos interiores (360°)
T: En **todo** cuadrilátero abcd, sin importar su forma ni su tipo, se cumple: \(\hat{a} + \hat{b} + \hat{c} + \hat{d} = 360°\). Sirve para hallar un ángulo que falta si conocemos los otros 3.
E: hallar el ángulo que falta en un cuadrilátero cualquiera
Q: \(\hat{a} = 100°\), \(\hat{b} = 85°\), \(\hat{c} = 95°\). Hallá \(\hat{d}\).
P: Planteamos la propiedad: \(\hat{a} + \hat{b} + \hat{c} + \hat{d} = 360°\)
P: Reemplazamos los datos: \(100° + 85° + 95° + \hat{d} = 360°\)
P: Sumamos los 3 ángulos conocidos: 100° + 85° + 95° = 280°.
P: Despejamos: \(\hat{d} = 360° - 280° = 80°\)
P: Verificamos: 100° + 85° + 95° + 80° = 360° ✓
A: \(\hat{d} = 80°\)
G: geo 270,175 | 1:pg 60,150,240,150,230.5,41.7,40.9,41.7 | 1:pt 60,150,-11.7,7.7 a | 1:pt 240,150,12.2,6.8 b | 1:pt 230.5,41.7,11.9,-7.4 c | 1:pt 40.9,41.7,-12.4,-6.6 d | 1:an 60,150,0,100,24,42 100° | 1:anb 240,150,95,180,24,42 85° | 1:ang 230.5,41.7,180,275,24,42 95° | 4:ano 40.9,41.7,280,360,24,42 80° | 1:txr 100,105 
X: Hallá el ángulo que falta.
I: \(\hat{a} = 110°\), \(\hat{b} = 80°\), \(\hat{c} = 90°\). Hallá \(\hat{d}\). || \(\hat{d} = 360° - 110° - 80° - 90° = 80°\)
I: \(\hat{a} = 95°\), \(\hat{b} = 105°\), \(\hat{c} = 75°\). Hallá \(\hat{d}\). || \(\hat{d} = 360° - 95° - 105° - 75° = 85°\)
I: \(\hat{a} = 130°\), \(\hat{b} = 60°\), \(\hat{c} = 80°\). Hallá \(\hat{d}\). || \(\hat{d} = 360° - 130° - 60° - 80° = 90°\)
H: El caso del paralelogramo
T: En un paralelogramo (también en el rombo, el rectángulo y el cuadrado), los **ángulos opuestos son iguales**: \(\hat{a} = \hat{c}\) y \(\hat{b} = \hat{d}\). Combinando esto con los 360°, si conocemos un ángulo ya sabemos los otros tres: \(\hat{b} = \hat{d} = (360° - 2\cdot\hat{a}) : 2\).
E: hallar los ángulos que faltan en un paralelogramo
Q: Paralelogramo abcd con \(\hat{a} = 72°\). Hallá \(\hat{b}\), \(\hat{c}\) y \(\hat{d}\).
P: El ángulo opuesto a \(\hat{a}\) es \(\hat{c}\), y en todo paralelogramo los opuestos son iguales: \(\hat{c} = \hat{a} = 72°\)
P: Nos quedan \(\hat{b}\) y \(\hat{d}\), que también son iguales entre sí (son el otro par de opuestos), y entre los 4 deben sumar 360°.
P: Planteamos: \(72° + \hat{b} + 72° + \hat{d} = 360°\), entonces \(\hat{b} + \hat{d} = 360° - 144° = 216°\)
P: Como son iguales: \(\hat{b} = \hat{d} = 216° : 2 = 108°\)
P: Verificamos: 72° + 108° + 72° + 108° = 360° ✓
A: \(\hat{c} = 72°\); \(\hat{b} = \hat{d} = 108°\)
G: geo 260,165 | 1:pg 30,140,180,140,207.6,55,57.6,55 | 1:pt 30,140,-12.6,6 a | 1:pt 180,140,11.5,8 b | 1:pt 207.6,55,12.6,-6 c | 1:pt 57.6,55,-11.5,-8 d | 1:an 30,140,0,72,24,42 72° | 4:anb 180,140,72,180,24,42 108° | 2:an 207.6,55,180,252,24,42 72° | 4:anb 57.6,55,252,360,24,42 108°
X: Paralelogramos: hallá los 3 ángulos que faltan.
I: Paralelogramo con \(\hat{a} = 50°\). Hallá \(\hat{b}\), \(\hat{c}\) y \(\hat{d}\). || \(\hat{c} = 50°\); \(\hat{b} = \hat{d} = (360° - 100°) : 2 = 130°\)
I: Paralelogramo con \(\hat{a} = 76°\). Hallá \(\hat{b}\), \(\hat{c}\) y \(\hat{d}\). || \(\hat{c} = 76°\); \(\hat{b} = \hat{d} = (360° - 152°) : 2 = 104°\)
I: Paralelogramo con \(\hat{a} = 63°\). Hallá \(\hat{b}\), \(\hat{c}\) y \(\hat{d}\). || \(\hat{c} = 63°\); \(\hat{b} = \hat{d} = (360° - 126°) : 2 = 117°\)
`;
