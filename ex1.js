// Modelos de evaluación de 1.º año (formato explicado en notes.js). Generado: números propios, inspirados en el tipo de ejercicio, no copiados.
window.EX1=String.raw`
% p1 | Modelo 1
@ Números naturales
? Resolvé aplicando las propiedades de la potenciación: \(2^{14} : 2^{10}\cdot 2^{2} =\)
+ \(64\)
- \(4\)
- \(32\)
- \(128\)
= Se resuelve de izquierda a derecha: primero el cociente (se restan los exponentes: 14 − 10 = 4) y después el producto (se suman: 4 + 2 = 6). Queda \(2^{6} = 64\).
? Resolvé: \((4^{9}\cdot 4^{5}) : (4^{7})^2 =\)
+ \(1\)
- \(0\)
- \(4\)
- \(4^{2}\)
= Paréntesis: \(4^{14}\) (se suman los exponentes). Potencia de potencia: \(4^{14}\) (se multiplican). Cociente: \(4^{0} = 1\). ¡Exponente 0 da 1, no 0!
? Resolvé aplicando el orden de las operaciones: \(180 - (7^2 + 2\cdot 8) : 13 =\)
+ \(175\)
- \(8\)
- \(174\)
- \(176\)
= Paréntesis: \(7^2 + 2\cdot 8 = 49 + 16 = 65\). División: \(65 : 13 = 5\). Resta: \(180 - 5 = 175\).
? Resolvé: \([19 + (11 - 7)^2] : 5 + 6\cdot 7 =\)
+ \(49\)
- \(91\)
- \(52\)
- \(48\)
= Paréntesis: \(11 - 7 = 4\); potencia: \(4^2 = 16\); corchete: \(19 + 16 = 35\). Después \(35 : 5 = 7\) y \(6\cdot 7 = 42\). Suma: \(49\).
# Marcá con ✔ si cada número es divisible por 2, 3, 5, 6 y/o 10.
T 132:2,3,6|255:3,5|370:2,5,10|414:2,3,6|525:3,5|618:2,3,6|735:3,5|840:2,3,5,6,10
= Por 2: termina en cifra par. Por 3: la suma de sus cifras es múltiplo de 3. Por 5: termina en 0 o 5. Por 6: es divisible por 2 y por 3 a la vez. Por 10: termina en 0.
? ¿6.285 es divisible por 3 y por 5?
+ Es divisible por 3 y por 5.
- Es divisible por 3, pero no por 5.
- Es divisible por 5, pero no por 3.
- No es divisible ni por 3 ni por 5.
= Suma de cifras: 6+2+8+5 = 21, que es múltiplo de 3. Termina en 5: sí es divisible por 5.
? Calculá el D.C.M. y el M.C.M. de 30, 45 y 75.
+ D.C.M. = 15 y M.C.M. = 450
- D.C.M. = 450 y M.C.M. = 15
- D.C.M. = 30 y M.C.M. = 450
- D.C.M. = 15 y M.C.M. = 6.750
= Factorizamos: \(30 = 2\cdot 3\cdot 5\), \(45 = 3^{2}\cdot 5\), \(75 = 3\cdot 5^{2}\). D.C.M.: factores comunes con el menor exponente. M.C.M.: todos los factores con el mayor exponente.
? Tres alarmas suenan: una cada 12 minutos, otra cada 18 minutos y otra cada 30 minutos. Si acaban de sonar juntas, ¿dentro de cuántos minutos volverán a sonar las tres a la vez?
+ Dentro de 180 minutos
- Dentro de 6 minutos
- Dentro de 6.480 minutos
- Dentro de 90 minutos
= Son hechos que se repiten y queremos saber cuándo vuelven a coincidir: usamos el M.C.M. M.C.M.(12, 18, 30) = 180.
@ Ecuaciones
? El cuádruple de la edad de Lucía es igual a la mitad de 96. ¿Qué edad tiene Lucía?
+ 12 años
- 48 años
- 24 años
- 14 años
= Planteamos \(4x = 96 : 2\), es decir \(4x = 48\), entonces \(x = 48 : 4 = 12\).
? Entre Ian y Bruno tienen 380 figuritas. Bruno tiene 50 figuritas más que Ian. ¿Cuántas figuritas tiene cada uno?
+ Ian: 165; Bruno: 215
- Ian: 190; Bruno: 240
- Ian: 215; Bruno: 165
- Ian: 115; Bruno: 265
= Llamamos x a lo que tiene Ian: \(x + (x + 50) = 380\), \(2x = 330\), \(x = 165\). Bruno tiene 165 + 50 = 215.
? Resolvé: \((x + 5)^2 + 4^3 = 17^2\)
+ \(x = 10\)
- \(x = 220\)
- \(x = 20\)
- \(x = 11\)
= Potencias: \(4^3 = 64\) y \(17^2 = 289\). Queda \((x + 5)^2 = 289 - 64 = 225\). Raíz cuadrada: \(x + 5 = 15\), entonces \(x = 10\).
? Resolvé: \(3x - 2^{9} : 2^{6} = \sqrt{121} + 5^0 + x\)
+ \(x = 10\)
- \(x = 9\)
- \(x = 2\)
- \(x = 11\)
= \(2^{9} : 2^{6} = 2^{3} = 8\), \(\sqrt{121} = 11\) y \(5^0 = 1\). Queda \(3x - 8 = 12 + x\); agrupamos: \(2x = 20\), \(x = 10\).
? Resolvé: \(\sqrt{4x + 9} + 2\cdot 10^0 = 3^2\)
+ \(x = 10\)
- \(x = 12\)
- \(x = 16\)
- \(x = 11\)
= \(2\cdot 10^0 = 2\) y \(3^2 = 9\). Dejamos la raíz sola: \(\sqrt{4x + 9} = 7\). Elevamos al cuadrado: \(4x + 9 = 49\), \(4x = 40\), \(x = 10\).
? Resolvé: \(5\cdot (x - 3) = (x + 6)\cdot 2 + 9\)
+ \(x = 12\)
- \(x = 8\)
- \(x = 10\)
- \(x = 15\)
= Distributiva: \(5x - 15 = 2x + 12 + 9\). Agrupamos: \(3x = 36\), \(x = 12\).
@ Sistema sexagesimal
? Pasá a segundos: 26° 35' 48"
+ 95.748"
- 3.708"
- 93.683"
- 95.700"
= \(26\cdot 3600 + 35\cdot 60 + 48 = 93600 + 2100 + 48 = 95748\).
? Pasá a grados, minutos y segundos: 47.115"
+ 13° 5' 15"
- 13° 6' 15"
- 14° 5' 15"
- 13° 85' 15"
= \(47115 : 3600 = 13\) y sobran 315; \(315 : 60 = 5\) y sobran 15.
? Resolvé: 33° 47' 52" + 18° 36' 29"
+ 52° 24' 21"
- 51° 23' 21"
- 52° 23' 21"
- 53° 24' 21"
= Sumamos cada columna: segundos 81, minutos 83, grados 51. Agrupamos de a 60 empezando por los segundos (lo que pasa de 60 se lleva a la columna de la izquierda).
? Resolvé: 63° 12' 25" − 28° 47' 39"
+ 34° 24' 46"
- 35° 35' 14"
- 34° 25' 46"
- 35° 24' 46"
= Como en los segundos y en los minutos el de arriba es más chico, pedimos prestado: 1' = 60" y 1° = 60'. Se resuelve de derecha a izquierda.
? Resolvé: 7° 43' 26" · 6
+ 46° 20' 36"
- 42° 18' 36"
- 46° 19' 36"
- 47° 20' 36"
= Empezamos por los segundos: 26 · 6 = 156 = 2' 36". Minutos: 43 · 6 + 2 = 260 = 4° 20'. Grados: 7 · 6 + 4 = 46°.
? Resolvé (da exacta): 63° 57' 55" : 5
+ 12° 47' 35"
- 12° 11' 11"
- 12° 48' 35"
- 11° 47' 35"
= Empezamos por los grados: 63 : 5 = 12 y sobran 3° = 180', que se suman a los minutos: 237'. Seguimos igual con los minutos y bajamos el resto a los segundos.
@ Ángulos
? En la figura, \(\hat{\alpha} = 5x + 4°\) y \(\hat{\varepsilon} = 3x + 6°\). ¿Cuánto valen x y \(\hat{\omega}\)? {geo:260,200 | 1:ln 15,100,245,100 | 1:ln 130,190,130,10 | 1:ln 25.8,148.6,234.2,51.4 | 1:pt 130,100,0,0 | 1:an 130,100,0,25,44,60 5x + 4° | 1:anb 130,100,25,90,58,74 3x + 6° | 1:ang 130,100,205,270,58,76 ω | 1:ra 130,100,270,13 | 1:txr 152,124 π}
+ \(x = 10\) y \(\hat{\omega} = 36°\)
- \(x = 10\) y \(\hat{\omega} = 54°\)
- \(x = 21\) y \(\hat{\omega} = 69°\)
- \(x = 10\) y \(\hat{\omega} = 90°\)
= \(\hat{\alpha} + \hat{\varepsilon} = 90°\): \(8x + 10° = 90°\), \(x = 10\). \(\hat{\alpha} = 54°\), \(\hat{\varepsilon} = 36°\) y \(\hat{\omega}\) es opuesto por el vértice a \(\hat{\varepsilon}\): \(\hat{\omega} = 36°\).
? En la figura, \(\hat{\omega} = 5x + 8°\) y \(\hat{\theta} = 3x + 30°\). ¿Cuánto valen x y \(\hat{\pi}\)? {geo:260,200 | 1:ln 157.2,201.4,102.8,-1.4 | 1:ln 39.1,152.5,220.9,47.5 | 1:pt 130,100,0,0 | 1:ano 130,100,30,105,34,52 5x + 8° | 1:anb 130,100,210,285,34,52 3x + 30° | 1:an 130,100,105,210,26,44 π | 1:ang 130,100,285,390,26,44 ε}
+ \(x = 11\) y \(\hat{\pi} = 117°\)
- \(x = 11\) y \(\hat{\pi} = 63°\)
- \(x = 11\) y \(\hat{\pi} = 27°\)
- \(x = 17\) y \(\hat{\pi} = 87°\)
= Opuestos por el vértice son iguales: \(5x + 8° = 3x + 30°\), \(x = 11\), \(\hat{\omega} = \hat{\theta} = 63°\). \(\hat{\pi}\) es adyacente a \(\hat{\omega}\): \(\hat{\pi} = 180° - 63° = 117°\).
? Un ángulo de 97°, ¿cómo se clasifica?
+ Obtuso
- Agudo
- Recto
- Llano
= Agudo: menos de 90°. Recto: 90°. Obtuso: más de 90° y menos de 180°. Llano: 180°.
? ¿Cuál es el complemento de 27°?
+ 63°
- 153°
- 117°
- 27°
= El complemento es lo que le falta para llegar a 90°: 90° − 27° = 63°.
? Trazás con regla y compás la mediatriz de un segmento AB de 7 cm. ¿Qué tiene que cumplir tu dibujo?
+ Corta a AB en su punto medio, a 3,5 cm de A y de B, formando un ángulo de 90°.
- Corta a AB a 3 cm de A y a 4 cm de B, formando un ángulo de 90°.
- Pasa por A y forma un ángulo de 90° con AB.
- Corta a AB en su punto medio, formando un ángulo de 45°.
= La mediatriz es perpendicular al segmento (90°) y pasa por su punto medio: 7 : 2 = 3,5 cm.
@ Triángulos
? En el triángulo abc, \(\hat{a} = 3x\), \(\hat{b} = x + 20°\) y \(\hat{c} = 4x\). ¿Cuánto valen x y los ángulos? {geo:300,170 | 1:pg 25,150,275,150,170,20 | 1:pt 25,150,-14.2,4.7 a | 1:pt 275,150,14.1,5.2 b | 1:pt 170,20,2.3,-14.8 c | 1:an 25,150,0,41.9,26,42 3x | 1:anb 275,150,128.9,180,26,62 x + 20° | 1:ang 170,20,221.9,308.9,26,42 4x}
+ \(x = 20\); \(\hat{a} = 60°\), \(\hat{b} = 40°\), \(\hat{c} = 80°\)
- \(x = 42\); \(\hat{a} = 126°\), \(\hat{b} = 62°\), \(\hat{c} = 168°\)
- \(x = 25\); \(\hat{a} = 75°\), \(\hat{b} = 45°\), \(\hat{c} = 100°\)
- \(x = 20\); \(\hat{a} = 40°\), \(\hat{b} = 80°\), \(\hat{c} = 60°\)
= La suma de los ángulos interiores es 180°: \(8x + 20° = 180°\), \(x = 20\). Reemplazamos en cada expresión. Verificamos: 60° + 40° + 80° = 180° ✓
? En la figura, el ángulo exterior en l mide 120°, \(\hat{j} = 2x + 10°\) y \(\hat{k} = 3x + 10°\). ¿Cuánto valen x y el ángulo interior \(\hat{l}\)? {geo:280,200 | 1:pg 30,185,250,185,130,55 | 1:pt 30,185,-13.9,5.6 j | 1:pt 250,185,14,5.4 k | 1:pt 130,55,-1.2,-15 l | 1:an 30,185,0,52.4,24,60 2x + 10° | 1:anb 250,185,132.7,180,24,60 3x + 10° | 1:ds 130,55,175,-3.5 | 1:ano 130,55,312.7,412.4,22,38 120°}
+ \(x = 20\); \(\hat{l} = 60°\)
- \(x = 20\); \(\hat{l} = 120°\)
- \(x = 32\); \(\hat{l} = 60°\)
- \(x = 20\); \(\hat{l} = 70°\)
= El ángulo exterior es igual a la suma de los dos interiores no adyacentes: \(5x + 20° = 120°\), \(x = 20\) (\(\hat{j} = 50°\), \(\hat{k} = 70°\)). El interior en l es su suplemento: 180° − 120° = 60°.
? Un triángulo tiene dos lados iguales de 6 cm, y el ángulo entre ellos mide 40°. ¿Cómo se clasifica y cuánto mide cada uno de los otros dos ángulos?
+ Isósceles y acutángulo; los otros dos miden 70° cada uno.
- Isósceles y obtusángulo; los otros dos miden 70° cada uno.
- Equilátero y acutángulo; los otros dos miden 60° cada uno.
- Isósceles y acutángulo; los otros dos miden 140° cada uno.
= Dos lados iguales: isósceles. Los otros dos ángulos son iguales: (180° − 40°) : 2 = 70°. Los tres ángulos son agudos: acutángulo.
? ¿Con cuál de estas ternas de lados NO se puede construir un triángulo?
+ 4 cm, 6 cm y 11 cm
- 5 cm, 7 cm y 9 cm
- 6 cm, 8 cm y 10 cm
- 7 cm, 7 cm y 3 cm
= Cada lado tiene que ser menor que la suma de los otros dos. Con 4 cm, 6 cm y 11 cm: 4 + 6 = 10, que no es mayor que 11.
? Te piden construir el triángulo rst con rs = 6 cm, rt = 9 cm y el ángulo r̂ = 70° (el que forman esos dos lados). ¿Qué caso es y cómo empezás?
+ Caso LAL: trazás rs, marcás 70° en r con el transportador y sobre esa semirrecta medís 9 cm.
- Caso LLL: trazás rs y usás el compás desde r y desde s.
- Caso ALA: trazás rs y marcás 70° en r y en s.
- Caso LAL: trazás rs, marcás 70° en s y medís 9 cm desde s.
= Se dan dos lados y el ángulo comprendido entre ellos: caso LAL. El ángulo va en el vértice que comparten los dos lados (r).
@ Cuadriláteros
? ¿Qué cuadrilátero es? Sus cuatro lados miden lo mismo, sus diagonales se cortan perpendicularmente en el punto medio y sus ángulos opuestos son iguales pero ninguno es recto.
+ Rombo
- Cuadrado
- Romboide
- Paralelogramo
= Mirá primero cuántos pares de lados paralelos tiene (0: trapezoide o romboide; 1: trapecio; 2: paralelogramo) y después lados, diagonales y ángulos.
? ¿Qué cuadrilátero es? Tiene dos pares de lados paralelos, los lados opuestos iguales (no los cuatro), y sus diagonales se cortan en el punto medio pero no son iguales ni perpendiculares.
+ Paralelogramo
- Rectángulo
- Rombo
- Trapecio isósceles
= Mirá primero cuántos pares de lados paralelos tiene (0: trapezoide o romboide; 1: trapecio; 2: paralelogramo) y después lados, diagonales y ángulos.
? En el cuadrilátero abcd, \(\hat{a} = 98°\), \(\hat{b} = 112°\) y \(\hat{c} = 67°\). ¿Cuánto mide \(\hat{d}\)?
+ 83°
- 93°
- 103°
- 97°
= La suma de los ángulos interiores de un cuadrilátero es 360°: \(\hat{d} = 360° - 98° - 112° - 67° = 83°\).
? En el paralelogramo abcd, \(\hat{a} = 66°\). ¿Cuánto miden los otros tres ángulos?
+ \(\hat{c} = 66°\); \(\hat{b} = \hat{d} = 114°\)
- \(\hat{c} = 114°\); \(\hat{b} = \hat{d} = 66°\)
- \(\hat{c} = 66°\); \(\hat{b} = \hat{d} = 124°\)
- \(\hat{c} = 66°\); \(\hat{b} = \hat{d} = 228°\)
= Los ángulos opuestos son iguales: \(\hat{c} = 66°\). Los otros dos: \((360° - 2\cdot 66°) : 2 = 114°\).
% p2 | Modelo 2
@ Números naturales
? Resolvé aplicando las propiedades de la potenciación: \(3^{15} : 3^{12}\cdot 3^{1} =\)
+ \(81\)
- \(9\)
- \(27\)
- \(243\)
= Se resuelve de izquierda a derecha: primero el cociente (se restan los exponentes: 15 − 12 = 3) y después el producto (se suman: 3 + 1 = 4). Queda \(3^{4} = 81\).
? Resolvé: \((8^{6}\cdot 8^{8}) : (8^{7})^2 =\)
+ \(1\)
- \(0\)
- \(8\)
- \(8^{2}\)
= Paréntesis: \(8^{14}\) (se suman los exponentes). Potencia de potencia: \(8^{14}\) (se multiplican). Cociente: \(8^{0} = 1\). ¡Exponente 0 da 1, no 0!
? Resolvé aplicando el orden de las operaciones: \(230 - (9^2 + 3\cdot 5) : 12 =\)
+ \(222\)
- \(11\)
- \(221\)
- \(195\)
= Paréntesis: \(9^2 + 3\cdot 5 = 81 + 15 = 96\). División: \(96 : 12 = 8\). Resta: \(230 - 8 = 222\).
? Resolvé: \([27 + (12 - 9)^2] : 6 + 5\cdot 8 =\)
+ \(46\)
- \(88\)
- \(55\)
- \(45\)
= Paréntesis: \(12 - 9 = 3\); potencia: \(3^2 = 9\); corchete: \(27 + 9 = 36\). Después \(36 : 6 = 6\) y \(5\cdot 8 = 40\). Suma: \(46\).
# Marcá con ✔ si cada número es divisible por 2, 3, 5, 6 y/o 10.
T 156:2,3,6|245:5|390:2,3,5,6,10|408:2,3,6|531:3|660:2,3,5,6,10|875:5|912:2,3,6
= Por 2: termina en cifra par. Por 3: la suma de sus cifras es múltiplo de 3. Por 5: termina en 0 o 5. Por 6: es divisible por 2 y por 3 a la vez. Por 10: termina en 0.
? ¿4.170 es divisible por 3 y por 5?
+ Es divisible por 3 y por 5.
- Es divisible por 3, pero no por 5.
- Es divisible por 5, pero no por 3.
- No es divisible ni por 3 ni por 5.
= Suma de cifras: 4+1+7+0 = 12, que es múltiplo de 3. Termina en 0: sí es divisible por 5.
? Calculá el D.C.M. y el M.C.M. de 40, 56 y 72.
+ D.C.M. = 8 y M.C.M. = 2.520
- D.C.M. = 2.520 y M.C.M. = 8
- D.C.M. = 4 y M.C.M. = 2.520
- D.C.M. = 8 y M.C.M. = 20.160
= Factorizamos: \(40 = 2^{3}\cdot 5\), \(56 = 2^{3}\cdot 7\), \(72 = 2^{3}\cdot 3^{2}\). D.C.M.: factores comunes con el menor exponente. M.C.M.: todos los factores con el mayor exponente.
? Para un torneo se juntaron 64 pelotas y 48 conos, y se quiere armar la mayor cantidad posible de equipos de entrenamiento iguales, usando todo, sin que sobre nada. ¿Cuántos equipos se pueden armar y qué tiene cada uno?
+ 16 equipos, con 4 pelotas y 3 conos cada uno
- 192 equipos
- 8 equipos, con 8 pelotas y 6 conos cada uno
- 16 equipos, con 3 pelotas y 4 conos cada uno
= Hay que repartir en partes iguales, sin que sobre nada, buscando la mayor cantidad: usamos el D.C.M. D.C.M.(64, 48) = 16. Cada equipo: 64 : 16 = 4 pelotas y 48 : 16 = 3 conos.
@ Ecuaciones
? El triple de la edad de Joaquín es igual a la tercera parte de 117. ¿Qué edad tiene Joaquín?
+ 13 años
- 117 años
- 39 años
- 38 años
= Planteamos \(3x = 117 : 3\), es decir \(3x = 39\), entonces \(x = 39 : 3 = 13\).
? Entre Juli y Lara tienen 270 cartas. Lara tiene 30 cartas menos que Juli. ¿Cuántas cartas tiene cada uno?
+ Juli: 150; Lara: 120
- Juli: 120; Lara: 150
- Juli: 135; Lara: 105
- Juli: 180; Lara: 90
= Llamamos x a lo que tiene Juli: \(x + (x - 30) = 270\), \(2x = 300\), \(x = 150\). Lara tiene 150 − 30 = 120.
? Resolvé: \((x + 3)^2 + 3^4 = 15^2\)
+ \(x = 9\)
- \(x = 141\)
- \(x = 15\)
- \(x = 10\)
= Potencias: \(3^4 = 81\) y \(15^2 = 225\). Queda \((x + 3)^2 = 225 - 81 = 144\). Raíz cuadrada: \(x + 3 = 12\), entonces \(x = 9\).
? Resolvé: \(4x - 3^{11} : 3^{9} = \sqrt{289} + 2^0 + x\)
+ \(x = 9\)
- \(x = 8\)
- \(x = 3\)
- \(x = 10\)
= \(3^{11} : 3^{9} = 3^{2} = 9\), \(\sqrt{289} = 17\) y \(2^0 = 1\). Queda \(4x - 9 = 18 + x\); agrupamos: \(3x = 27\), \(x = 9\).
? Resolvé: \(\sqrt{5x + 1} + 5\cdot 10^0 = 2^4\)
+ \(x = 24\)
- \(x = 2\)
- \(x = 46\)
- \(x = 25\)
= \(5\cdot 10^0 = 5\) y \(2^4 = 16\). Dejamos la raíz sola: \(\sqrt{5x + 1} = 11\). Elevamos al cuadrado: \(5x + 1 = 121\), \(5x = 120\), \(x = 24\).
? Resolvé: \(7\cdot (x - 1) = (2x + 4)\cdot 2 + 12\)
+ \(x = 9\)
- \(x = 7\)
- \(x = 10\)
- \(x = 12\)
= Distributiva: \(7x - 7 = 4x + 8 + 12\). Agrupamos: \(3x = 27\), \(x = 9\).
@ Sistema sexagesimal
? Pasá a segundos: 41° 12' 57"
+ 148.377"
- 3.237"
- 147.669"
- 148.320"
= \(41\cdot 3600 + 12\cdot 60 + 57 = 147600 + 720 + 57 = 148377\).
? Pasá a grados, minutos y segundos: 58.263"
+ 16° 11' 3"
- 16° 12' 3"
- 17° 11' 3"
- 16° 71' 3"
= \(58263 : 3600 = 16\) y sobran 663; \(663 : 60 = 11\) y sobran 3.
? Resolvé: 12° 29' 44" + 25° 48' 37" + 9° 57' 51"
+ 48° 16' 12"
- 46° 14' 12"
- 48° 15' 12"
- 49° 16' 12"
= Sumamos cada columna: segundos 132, minutos 134, grados 46. Agrupamos de a 60 empezando por los segundos (lo que pasa de 60 se lleva a la columna de la izquierda).
? Resolvé: 50° 5' 14" − 21° 38' 52"
+ 28° 26' 22"
- 29° 33' 38"
- 28° 27' 22"
- 29° 26' 22"
= Como en los segundos y en los minutos el de arriba es más chico, pedimos prestado: 1' = 60" y 1° = 60'. Se resuelve de derecha a izquierda.
? Resolvé: 14° 28' 55" · 4
+ 57° 55' 40"
- 56° 52' 40"
- 57° 54' 40"
- 58° 55' 40"
= Empezamos por los segundos: 55 · 4 = 220 = 3' 40". Minutos: 28 · 4 + 3 = 115 = 1° 55'. Grados: 14 · 4 + 1 = 57°.
? Resolvé (da exacta): 66° 7' 36" : 7
+ 9° 26' 48"
- 9° 1' 5"
- 9° 27' 48"
- 8° 26' 48"
= Empezamos por los grados: 66 : 7 = 9 y sobran 3° = 180', que se suman a los minutos: 187'. Seguimos igual con los minutos y bajamos el resto a los segundos.
@ Ángulos
? En la figura, \(\hat{\alpha} = 4x + 12°\) y \(\hat{\varepsilon} = 5x + 6°\). ¿Cuánto valen x y \(\hat{\omega}\)? {geo:260,200 | 1:ln 15,100,245,100 | 1:ln 130,190,130,10 | 1:ln 25.8,148.6,234.2,51.4 | 1:pt 130,100,0,0 | 1:an 130,100,0,25,44,60 4x + 12° | 1:anb 130,100,25,90,58,74 5x + 6° | 1:ang 130,100,205,270,58,76 ω | 1:ra 130,100,270,13 | 1:txr 152,124 π}
+ \(x = 8\) y \(\hat{\omega} = 46°\)
- \(x = 8\) y \(\hat{\omega} = 44°\)
- \(x = 18\) y \(\hat{\omega} = 96°\)
- \(x = 8\) y \(\hat{\omega} = 90°\)
= \(\hat{\alpha} + \hat{\varepsilon} = 90°\): \(9x + 18° = 90°\), \(x = 8\). \(\hat{\alpha} = 44°\), \(\hat{\varepsilon} = 46°\) y \(\hat{\omega}\) es opuesto por el vértice a \(\hat{\varepsilon}\): \(\hat{\omega} = 46°\).
? En la figura, \(\hat{\omega} = 7x + 3°\) y \(\hat{\theta} = 4x + 33°\). ¿Cuánto valen x y \(\hat{\pi}\)? {geo:260,200 | 1:ln 157.2,201.4,102.8,-1.4 | 1:ln 39.1,152.5,220.9,47.5 | 1:pt 130,100,0,0 | 1:ano 130,100,30,105,34,52 7x + 3° | 1:anb 130,100,210,285,34,52 4x + 33° | 1:an 130,100,105,210,26,44 π | 1:ang 130,100,285,390,26,44 ε}
+ \(x = 10\) y \(\hat{\pi} = 107°\)
- \(x = 10\) y \(\hat{\pi} = 73°\)
- \(x = 10\) y \(\hat{\pi} = 17°\)
- \(x = 13\) y \(\hat{\pi} = 86°\)
= Opuestos por el vértice son iguales: \(7x + 3° = 4x + 33°\), \(x = 10\), \(\hat{\omega} = \hat{\theta} = 73°\). \(\hat{\pi}\) es adyacente a \(\hat{\omega}\): \(\hat{\pi} = 180° - 73° = 107°\).
? Un ángulo de 89°, ¿cómo se clasifica?
+ Agudo
- Recto
- Obtuso
- Llano
= Agudo: menos de 90°. Recto: 90°. Obtuso: más de 90° y menos de 180°. Llano: 180°.
? ¿Cuál es el suplemento de 136°?
+ 44°
- 46°
- 224°
- 216°
= El suplemento es lo que le falta para llegar a 180°: 180° − 136° = 44°.
? Trazás la bisectriz de un ángulo de 124°. ¿Qué tiene que cumplir tu dibujo y cómo se clasifica el ángulo?
+ La bisectriz deja dos ángulos de 62°; el ángulo de 124° es obtuso.
- La bisectriz deja dos ángulos de 62°; el ángulo de 124° es agudo.
- La bisectriz deja un ángulo de 90° y otro de 34°; es obtuso.
- La bisectriz deja dos ángulos de 124°; es llano.
= La bisectriz divide al ángulo en dos partes iguales: 124° : 2 = 62°. Como 124° está entre 90° y 180°, es obtuso.
@ Triángulos
? En el triángulo abc, \(\hat{a} = x + 15°\), \(\hat{b} = 3x + 5°\) y \(\hat{c} = 2x + 10°\). ¿Cuánto valen x y los ángulos? {geo:300,170 | 1:pg 25,150,275,150,170,20 | 1:pt 25,150,-14.2,4.7 a | 1:pt 275,150,14.1,5.2 b | 1:pt 170,20,2.3,-14.8 c | 1:an 25,150,0,41.9,26,62 x + 15° | 1:anb 275,150,128.9,180,26,62 3x + 5° | 1:ang 170,20,221.9,308.9,26,62 2x + 10°}
+ \(x = 25\); \(\hat{a} = 40°\), \(\hat{b} = 80°\), \(\hat{c} = 60°\)
- \(x = 55\); \(\hat{a} = 70°\), \(\hat{b} = 170°\), \(\hat{c} = 120°\)
- \(x = 30\); \(\hat{a} = 45°\), \(\hat{b} = 95°\), \(\hat{c} = 70°\)
- \(x = 25\); \(\hat{a} = 80°\), \(\hat{b} = 60°\), \(\hat{c} = 40°\)
= La suma de los ángulos interiores es 180°: \(6x + 30° = 180°\), \(x = 25\). Reemplazamos en cada expresión. Verificamos: 40° + 80° + 60° = 180° ✓
? En la figura, el ángulo exterior en l mide 135°, \(\hat{j} = 4x + 3°\) y \(\hat{k} = x + 12°\). ¿Cuánto valen x y el ángulo interior \(\hat{l}\)? {geo:280,200 | 1:pg 30,185,250,185,130,55 | 1:pt 30,185,-13.9,5.6 j | 1:pt 250,185,14,5.4 k | 1:pt 130,55,-1.2,-15 l | 1:an 30,185,0,52.4,24,60 4x + 3° | 1:anb 250,185,132.7,180,24,60 x + 12° | 1:ds 130,55,175,-3.5 | 1:ano 130,55,312.7,412.4,22,38 135°}
+ \(x = 24\); \(\hat{l} = 45°\)
- \(x = 24\); \(\hat{l} = 135°\)
- \(x = 33\); \(\hat{l} = 45°\)
- \(x = 24\); \(\hat{l} = 55°\)
= El ángulo exterior es igual a la suma de los dos interiores no adyacentes: \(5x + 15° = 135°\), \(x = 24\) (\(\hat{j} = 99°\), \(\hat{k} = 36°\)). El interior en l es su suplemento: 180° − 135° = 45°.
? Un triángulo tiene lados de 9 cm, 12 cm y 15 cm, y el ángulo entre los lados de 9 y 12 cm mide 90°. ¿Cómo se clasifica?
+ Escaleno y rectángulo.
- Isósceles y rectángulo.
- Escaleno y obtusángulo.
- Escaleno y acutángulo.
= Tiene los 3 lados distintos: escaleno. Tiene un ángulo de 90°: rectángulo.
? ¿Con cuál de estas ternas de lados NO se puede construir un triángulo?
+ 3 cm, 8 cm y 12 cm
- 5 cm, 5 cm y 9 cm
- 6 cm, 9 cm y 13 cm
- 10 cm, 4 cm y 7 cm
= Cada lado tiene que ser menor que la suma de los otros dos. Con 3 cm, 8 cm y 12 cm: 3 + 8 = 11, que no es mayor que 12.
? Te piden construir el triángulo mno con mn = 8 cm, m̂ = 45° y n̂ = 75°. ¿Qué caso es y cuánto va a medir el tercer ángulo?
+ Caso ALA; ô = 60°.
- Caso LAL; ô = 60°.
- Caso ALA; ô = 120°.
- Caso LLL; ô = 60°.
= Se dan un lado y los dos ángulos de sus extremos: caso ALA. El tercer ángulo: 180° − 45° − 75° = 60°.
@ Cuadriláteros
? ¿Qué cuadrilátero es? Tiene un solo par de lados paralelos y uno de los lados no paralelos es perpendicular a esos dos, así que tiene dos ángulos rectos.
+ Trapecio rectángulo
- Rectángulo
- Trapecio isósceles
- Trapezoide
= Mirá primero cuántos pares de lados paralelos tiene (0: trapezoide o romboide; 1: trapecio; 2: paralelogramo) y después lados, diagonales y ángulos.
? ¿Qué cuadrilátero es? Tiene sus cuatro ángulos rectos, sus cuatro lados iguales y sus diagonales son iguales y perpendiculares.
+ Cuadrado
- Rombo
- Rectángulo
- Paralelogramo
= Mirá primero cuántos pares de lados paralelos tiene (0: trapezoide o romboide; 1: trapecio; 2: paralelogramo) y después lados, diagonales y ángulos.
? En el cuadrilátero abcd, \(\hat{a} = 88°\), \(\hat{b} = 124°\) y \(\hat{c} = 71°\). ¿Cuánto mide \(\hat{d}\)?
+ 77°
- 87°
- 97°
- 103°
= La suma de los ángulos interiores de un cuadrilátero es 360°: \(\hat{d} = 360° - 88° - 124° - 71° = 77°\).
? En el paralelogramo abcd, \(\hat{a} = 105°\). ¿Cuánto miden los otros tres ángulos?
+ \(\hat{c} = 105°\); \(\hat{b} = \hat{d} = 75°\)
- \(\hat{c} = 75°\); \(\hat{b} = \hat{d} = 105°\)
- \(\hat{c} = 105°\); \(\hat{b} = \hat{d} = 105°\)
- \(\hat{c} = 105°\); \(\hat{b} = \hat{d} = 150°\)
= Los ángulos opuestos son iguales: \(\hat{c} = 105°\). Los otros dos: \((360° - 2\cdot 105°) : 2 = 75°\).
% p3 | Modelo 3
@ Números naturales
? Resolvé aplicando las propiedades de la potenciación: \(5^{11} : 5^{9}\cdot 5^{1} =\)
+ \(125\)
- \(5\)
- \(25\)
- \(625\)
= Se resuelve de izquierda a derecha: primero el cociente (se restan los exponentes: 11 − 9 = 2) y después el producto (se suman: 2 + 1 = 3). Queda \(5^{3} = 125\).
? Resolvé: \((12^{10}\cdot 12^{6}) : (12^{8})^2 =\)
+ \(1\)
- \(0\)
- \(12\)
- \(12^{2}\)
= Paréntesis: \(12^{16}\) (se suman los exponentes). Potencia de potencia: \(12^{16}\) (se multiplican). Cociente: \(12^{0} = 1\). ¡Exponente 0 da 1, no 0!
? Resolvé aplicando el orden de las operaciones: \(160 - (4^2 + 6\cdot 9) : 10 =\)
+ \(153\)
- \(9\)
- \(152\)
- \(154\)
= Paréntesis: \(4^2 + 6\cdot 9 = 16 + 54 = 70\). División: \(70 : 10 = 7\). Resta: \(160 - 7 = 153\).
? Resolvé: \([11 + (17 - 12)^2] : 4 + 9\cdot 3 =\)
+ \(36\)
- \(54\)
- \(66\)
- \(35\)
= Paréntesis: \(17 - 12 = 5\); potencia: \(5^2 = 25\); corchete: \(11 + 25 = 36\). Después \(36 : 4 = 9\) y \(9\cdot 3 = 27\). Suma: \(36\).
# Marcá con ✔ si cada número es divisible por 2, 3, 5, 6 y/o 10.
T 126:2,3,6|280:2,5,10|315:3,5|462:2,3,6|507:3|690:2,3,5,6,10|745:5|996:2,3,6
= Por 2: termina en cifra par. Por 3: la suma de sus cifras es múltiplo de 3. Por 5: termina en 0 o 5. Por 6: es divisible por 2 y por 3 a la vez. Por 10: termina en 0.
? ¿5.326 es divisible por 3 y por 5?
+ No es divisible ni por 3 ni por 5.
- Es divisible por 3 y por 5.
- Es divisible por 3, pero no por 5.
- Es divisible por 5, pero no por 3.
= Suma de cifras: 5+3+2+6 = 16, que no es múltiplo de 3. Termina en 6: no es divisible por 5.
? Calculá el D.C.M. y el M.C.M. de 28, 42 y 70.
+ D.C.M. = 14 y M.C.M. = 420
- D.C.M. = 420 y M.C.M. = 14
- D.C.M. = 7 y M.C.M. = 420
- D.C.M. = 14 y M.C.M. = 5.880
= Factorizamos: \(28 = 2^{2}\cdot 7\), \(42 = 2\cdot 3\cdot 7\), \(70 = 2\cdot 5\cdot 7\). D.C.M.: factores comunes con el menor exponente. M.C.M.: todos los factores con el mayor exponente.
? Tres faros se encienden: uno cada 16 segundos, otro cada 20 segundos y otro cada 24 segundos. Si ahora se encendieron juntos, ¿dentro de cuántos segundos volverán a encenderse los tres a la vez?
+ Dentro de 240 segundos
- Dentro de 4 segundos
- Dentro de 7.680 segundos
- Dentro de 120 segundos
= Son hechos que se repiten y queremos saber cuándo vuelven a coincidir: usamos el M.C.M. M.C.M.(16, 20, 24) = 240.
@ Ecuaciones
? El doble de la edad de Sofía es igual a la cuarta parte de 112. ¿Qué edad tiene Sofía?
+ 14 años
- 224 años
- 28 años
- 54 años
= Planteamos \(2x = 112 : 4\), es decir \(2x = 28\), entonces \(x = 28 : 2 = 14\).
? Entre Mateo y Olivia tienen 610 bolitas. Olivia tiene 70 bolitas más que Mateo. ¿Cuántas bolitas tiene cada uno?
+ Mateo: 270; Olivia: 340
- Mateo: 305; Olivia: 375
- Mateo: 340; Olivia: 270
- Mateo: 200; Olivia: 410
= Llamamos x a lo que tiene Mateo: \(x + (x + 70) = 610\), \(2x = 540\), \(x = 270\). Olivia tiene 270 + 70 = 340.
? Resolvé: \((x + 4)^2 + 5^2 = 13^2\)
+ \(x = 8\)
- \(x = 140\)
- \(x = 16\)
- \(x = 9\)
= Potencias: \(5^2 = 25\) y \(13^2 = 169\). Queda \((x + 4)^2 = 169 - 25 = 144\). Raíz cuadrada: \(x + 4 = 12\), entonces \(x = 8\).
? Resolvé: \(4x - 6^{7} : 6^{5} = \sqrt{121} + 9^0 + x\)
+ \(x = 16\)
- \(x = 15\)
- \(x = 18\)
- \(x = 12\)
= \(6^{7} : 6^{5} = 6^{2} = 36\), \(\sqrt{121} = 11\) y \(9^0 = 1\). Queda \(4x - 36 = 12 + x\); agrupamos: \(3x = 48\), \(x = 16\).
? Resolvé: \(\sqrt{7x + 1} + 2\cdot 10^0 = 2^3\)
+ \(x = 5\)
- \(x = 7\)
- \(x = 6\)
- \(x = 4\)
= \(2\cdot 10^0 = 2\) y \(2^3 = 8\). Dejamos la raíz sola: \(\sqrt{7x + 1} = 6\). Elevamos al cuadrado: \(7x + 1 = 36\), \(7x = 35\), \(x = 5\).
? Resolvé: \(4\cdot (x - 5) = (x + 2)\cdot 2 + 8\)
+ \(x = 16\)
- \(x = 14\)
- \(x = 15\)
- \(x = 19\)
= Distributiva: \(4x - 20 = 2x + 4 + 8\). Agrupamos: \(2x = 32\), \(x = 16\).
@ Sistema sexagesimal
? Pasá a segundos: 13° 49' 26"
+ 49.766"
- 3.746"
- 46.875"
- 49.740"
= \(13\cdot 3600 + 49\cdot 60 + 26 = 46800 + 2940 + 26 = 49766\).
? Pasá a grados, minutos y segundos: 22.539"
+ 6° 15' 39"
- 6° 16' 39"
- 7° 15' 39"
- 6° 75' 39"
= \(22539 : 3600 = 6\) y sobran 939; \(939 : 60 = 15\) y sobran 39.
? Resolvé: 27° 55' 18" + 36° 19' 56"
+ 64° 15' 14"
- 63° 14' 14"
- 64° 14' 14"
- 65° 15' 14"
= Sumamos cada columna: segundos 74, minutos 74, grados 63. Agrupamos de a 60 empezando por los segundos (lo que pasa de 60 se lleva a la columna de la izquierda).
? Resolvé: 75° 20' 9" − 46° 37' 45"
+ 28° 42' 24"
- 29° 17' 36"
- 28° 43' 24"
- 29° 42' 24"
= Como en los segundos y en los minutos el de arriba es más chico, pedimos prestado: 1' = 60" y 1° = 60'. Se resuelve de derecha a izquierda.
? Resolvé: 5° 36' 47" · 9
+ 50° 31' 3"
- 45° 24' 3"
- 50° 30' 3"
- 51° 31' 3"
= Empezamos por los segundos: 47 · 9 = 423 = 7' 3". Minutos: 36 · 9 + 7 = 331 = 5° 31'. Grados: 5 · 9 + 5 = 50°.
? Resolvé (da exacta): 48° 58' 21" : 3
+ 16° 19' 27"
- 16° 19' 7"
- 16° 20' 27"
- 15° 19' 27"
= Empezamos por los grados: 48 : 3 = 16 y sobran 0° = 0', que se suman a los minutos: 58'. Seguimos igual con los minutos y bajamos el resto a los segundos.
@ Ángulos
? En la figura, \(\hat{\alpha} = 2x + 15°\) y \(\hat{\varepsilon} = 7x + 3°\). ¿Cuánto valen x y \(\hat{\omega}\)? {geo:260,200 | 1:ln 15,100,245,100 | 1:ln 130,190,130,10 | 1:ln 25.8,148.6,234.2,51.4 | 1:pt 130,100,0,0 | 1:an 130,100,0,25,44,60 2x + 15° | 1:anb 130,100,25,90,58,74 7x + 3° | 1:ang 130,100,205,270,58,76 ω | 1:ra 130,100,270,13 | 1:txr 152,124 π}
+ \(x = 8\) y \(\hat{\omega} = 59°\)
- \(x = 8\) y \(\hat{\omega} = 31°\)
- \(x = 18\) y \(\hat{\omega} = 129°\)
- \(x = 8\) y \(\hat{\omega} = 90°\)
= \(\hat{\alpha} + \hat{\varepsilon} = 90°\): \(9x + 18° = 90°\), \(x = 8\). \(\hat{\alpha} = 31°\), \(\hat{\varepsilon} = 59°\) y \(\hat{\omega}\) es opuesto por el vértice a \(\hat{\varepsilon}\): \(\hat{\omega} = 59°\).
? En la figura, \(\hat{\omega} = 6x + 10°\) y \(\hat{\theta} = 2x + 46°\). ¿Cuánto valen x y \(\hat{\pi}\)? {geo:260,200 | 1:ln 157.2,201.4,102.8,-1.4 | 1:ln 39.1,152.5,220.9,47.5 | 1:pt 130,100,0,0 | 1:ano 130,100,30,105,34,52 6x + 10° | 1:anb 130,100,210,285,34,52 2x + 46° | 1:an 130,100,105,210,26,44 π | 1:ang 130,100,285,390,26,44 ε}
+ \(x = 9\) y \(\hat{\pi} = 116°\)
- \(x = 9\) y \(\hat{\pi} = 64°\)
- \(x = 9\) y \(\hat{\pi} = 26°\)
- \(x = 15\) y \(\hat{\pi} = 80°\)
= Opuestos por el vértice son iguales: \(6x + 10° = 2x + 46°\), \(x = 9\), \(\hat{\omega} = \hat{\theta} = 64°\). \(\hat{\pi}\) es adyacente a \(\hat{\omega}\): \(\hat{\pi} = 180° - 64° = 116°\).
? Un ángulo de 180°, ¿cómo se clasifica?
+ Llano
- Agudo
- Recto
- Obtuso
= Agudo: menos de 90°. Recto: 90°. Obtuso: más de 90° y menos de 180°. Llano: 180°.
? ¿Cuál es el complemento de 64°?
+ 26°
- 116°
- 154°
- 64°
= El complemento es lo que le falta para llegar a 90°: 90° − 64° = 26°.
? Para trazar la mediatriz de un segmento AB con compás, ¿qué abertura tenés que usar?
+ Una abertura mayor que la mitad de AB, la misma desde A y desde B.
- Una abertura menor que la mitad de AB.
- Una abertura distinta desde A que desde B.
- Exactamente la mitad de AB.
= Si la abertura es mayor que la mitad de AB, los arcos desde A y desde B se cortan en dos puntos; uniéndolos se obtiene la mediatriz.
@ Triángulos
? En el triángulo abc, \(\hat{a} = 5x\), \(\hat{b} = 2x + 12°\) y \(\hat{c} = 3x + 18°\). ¿Cuánto valen x y los ángulos? {geo:300,170 | 1:pg 25,150,275,150,170,20 | 1:pt 25,150,-14.2,4.7 a | 1:pt 275,150,14.1,5.2 b | 1:pt 170,20,2.3,-14.8 c | 1:an 25,150,0,41.9,26,42 5x | 1:anb 275,150,128.9,180,26,62 2x + 12° | 1:ang 170,20,221.9,308.9,26,62 3x + 18°}
+ \(x = 15\); \(\hat{a} = 75°\), \(\hat{b} = 42°\), \(\hat{c} = 63°\)
- \(x = 33\); \(\hat{a} = 165°\), \(\hat{b} = 78°\), \(\hat{c} = 117°\)
- \(x = 20\); \(\hat{a} = 100°\), \(\hat{b} = 52°\), \(\hat{c} = 78°\)
- \(x = 15\); \(\hat{a} = 42°\), \(\hat{b} = 63°\), \(\hat{c} = 75°\)
= La suma de los ángulos interiores es 180°: \(10x + 30° = 180°\), \(x = 15\). Reemplazamos en cada expresión. Verificamos: 75° + 42° + 63° = 180° ✓
? En la figura, el ángulo exterior en l mide 110°, \(\hat{j} = 3x + 5°\) y \(\hat{k} = 2x + 15°\). ¿Cuánto valen x y el ángulo interior \(\hat{l}\)? {geo:280,200 | 1:pg 30,185,250,185,130,55 | 1:pt 30,185,-13.9,5.6 j | 1:pt 250,185,14,5.4 k | 1:pt 130,55,-1.2,-15 l | 1:an 30,185,0,52.4,24,60 3x + 5° | 1:anb 250,185,132.7,180,24,60 2x + 15° | 1:ds 130,55,175,-3.5 | 1:ano 130,55,312.7,412.4,22,38 110°}
+ \(x = 18\); \(\hat{l} = 70°\)
- \(x = 18\); \(\hat{l} = 110°\)
- \(x = 32\); \(\hat{l} = 70°\)
- \(x = 18\); \(\hat{l} = 80°\)
= El ángulo exterior es igual a la suma de los dos interiores no adyacentes: \(5x + 20° = 110°\), \(x = 18\) (\(\hat{j} = 59°\), \(\hat{k} = 51°\)). El interior en l es su suplemento: 180° − 110° = 70°.
? Un triángulo isósceles tiene un ángulo de 124° entre sus lados iguales. ¿Cuánto mide cada uno de los otros dos ángulos y cómo se clasifica según sus ángulos?
+ 28° cada uno; obtusángulo.
- 56° cada uno; obtusángulo.
- 28° cada uno; acutángulo.
- 62° cada uno; obtusángulo.
= Los otros dos ángulos son iguales: (180° − 124°) : 2 = 56° : 2 = 28°. Tiene un ángulo obtuso: obtusángulo.
? ¿Con cuál de estas ternas de lados NO se puede construir un triángulo?
+ 2 cm, 9 cm y 12 cm
- 8 cm, 8 cm y 8 cm
- 5 cm, 12 cm y 13 cm
- 6 cm, 10 cm y 15 cm
= Cada lado tiene que ser menor que la suma de los otros dos. Con 2 cm, 9 cm y 12 cm: 2 + 9 = 11, que no es mayor que 12.
? Te piden construir el triángulo xyz con xy = 8 cm, yz = 5 cm y xz = 6 cm. ¿Qué caso es y se puede construir?
+ Caso LLL; sí se puede, porque 5 + 6 = 11 es mayor que 8.
- Caso LLL; no se puede, porque 5 + 6 es menor que 8.
- Caso LAL; sí se puede.
- Caso ALA; sí se puede.
= Se dan los 3 lados: caso LLL. Revisamos la desigualdad triangular: los dos lados más cortos suman 11, que es mayor que 8.
@ Cuadriláteros
? ¿Qué cuadrilátero es? No tiene lados paralelos, pero tiene dos pares de lados consecutivos iguales, y una de sus diagonales es mediatriz de la otra.
+ Romboide
- Rombo
- Trapezoide
- Trapecio isósceles
= Mirá primero cuántos pares de lados paralelos tiene (0: trapezoide o romboide; 1: trapecio; 2: paralelogramo) y después lados, diagonales y ángulos.
? ¿Qué cuadrilátero es? Tiene un solo par de lados paralelos, los dos lados no paralelos son distintos y sus diagonales también son distintas.
+ Trapecio escaleno
- Trapecio isósceles
- Trapezoide
- Paralelogramo
= Mirá primero cuántos pares de lados paralelos tiene (0: trapezoide o romboide; 1: trapecio; 2: paralelogramo) y después lados, diagonales y ángulos.
? En el cuadrilátero abcd, \(\hat{a} = 135°\), \(\hat{b} = 58°\) y \(\hat{c} = 102°\). ¿Cuánto mide \(\hat{d}\)?
+ 65°
- 75°
- 85°
- 115°
= La suma de los ángulos interiores de un cuadrilátero es 360°: \(\hat{d} = 360° - 135° - 58° - 102° = 65°\).
? En el paralelogramo abcd, \(\hat{a} = 81°\). ¿Cuánto miden los otros tres ángulos?
+ \(\hat{c} = 81°\); \(\hat{b} = \hat{d} = 99°\)
- \(\hat{c} = 99°\); \(\hat{b} = \hat{d} = 81°\)
- \(\hat{c} = 81°\); \(\hat{b} = \hat{d} = 109°\)
- \(\hat{c} = 81°\); \(\hat{b} = \hat{d} = 198°\)
= Los ángulos opuestos son iguales: \(\hat{c} = 81°\). Los otros dos: \((360° - 2\cdot 81°) : 2 = 99°\).
`;
