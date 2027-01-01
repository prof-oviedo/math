// Materia pendiente: exámenes de ejemplo con su resolución (formato explicado en notes.js, "Materia pendiente").
// Para sumar un examen: empezá con "# id | año | título | pdf sin respuestas (opcional)" (el id no se repite; año = 1, 2, 4 o 5).
window.PEND=String.raw`
# n1p | 1 | Modelo 1 (2025) | pdf/1-anio-2025-modelo-1.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen). Los ejercicios 5 y 6 se hacen en la hoja del examen, con regla, compás y transportador; los demás, en hoja aparte y con todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Números naturales (1,5 puntos)
V: videos/p/1/pend-1-m1-ej1.mp4 | 5 min
T: Resolver aplicando propiedades de la potenciación y de la radicación:
T: **a.** \((5^{8}\cdot 5^{6}) : (5^{3})^{4} + \sqrt{2}\cdot\sqrt{32} - \sqrt[3]{500} : \sqrt[3]{4} + 7^{0} =\)
T: **b.** \([(3^{4})^{3} : 3^{10} + 2^{4}] : 5 + \sqrt{6^{2} + 8^{2}} =\)
E: a.
P: Separamos en términos: \((5^{8}\cdot 5^{6}) : (5^{3})^{4}\) ; \(+\sqrt{2}\cdot\sqrt{32}\) ; \(-\sqrt[3]{500} : \sqrt[3]{4}\) ; \(+\,7^{0}\)
P: Producto de igual base (se suman los exponentes): \(5^{8}\cdot 5^{6} = 5^{14}\). Potencia de potencia (se multiplican): \((5^{3})^{4} = 5^{12}\). Cociente de igual base (se restan): \(5^{14} : 5^{12} = 5^{2} = 25\)
P: Las raíces no son exactas por separado, así que las juntamos en una sola (mismo índice): \(\sqrt{2}\cdot\sqrt{32} = \sqrt{2\cdot 32} = \sqrt{64} = 8\)
P: Lo mismo con la división: \(\sqrt[3]{500} : \sqrt[3]{4} = \sqrt[3]{500 : 4} = \sqrt[3]{125} = 5\)
P: Todo número (distinto de 0) elevado a la 0 da 1: \(7^{0} = 1\)
P: Juntamos los resultados: \(25 + 8 - 5 + 1 = 29\)
A: \(29\)
E: b.
P: Dentro del corchete. Potencia de potencia: \((3^{4})^{3} = 3^{12}\). Cociente de igual base: \(3^{12} : 3^{10} = 3^{2} = 9\)
P: \(2^{4} = 16\), entonces el corchete queda \([9 + 16] = 25\)
P: \(25 : 5 = 5\)
P: Primero resolvemos lo que está dentro de la raíz: \(\sqrt{6^{2} + 8^{2}} = \sqrt{36 + 64} = \sqrt{100} = 10\)
P: Juntamos los resultados: \(5 + 10 = 15\)
A: \(15\)
## Números naturales: situación problemática (1,5 puntos)
V: videos/p/1/pend-1-m1-ej2.mp4 | 2 min y medio
T: Tres alarmas de una fábrica suenan cada 12, 18 y 30 minutos. Si a las 9:00 sonaron las tres juntas, ¿a qué hora vuelven a sonar juntas por primera vez?
E:
P: Buscamos el primer momento en que vuelven a coincidir: es un múltiplo de 12, de 18 y de 30 a la vez, el más chico. Se busca el **M.C.M.**
P: Descomponemos en factores primos: \(12 = 2^{2}\cdot 3\) ; \(18 = 2\cdot 3^{2}\) ; \(30 = 2\cdot 3\cdot 5\)
P: Para el M.C.M. tomamos todos los factores (comunes y no comunes) con el mayor exponente: \(2^{2}\cdot 3^{2}\cdot 5 = 4\cdot 9\cdot 5 = 180\)
P: 180 minutos son 3 horas (\(180 : 60 = 3\)). Desde las 9:00, tres horas después son las 12:00.
A: Vuelven a sonar juntas a las **12:00**.
## Ecuaciones (1,5 puntos)
V: videos/p/1/pend-1-m1-ej3.mp4 | 2 min y medio
T: Resolver la siguiente ecuación y verificar: \(5\cdot(x + 2) - (2^{3})^{2} : 2^{4} = 3\cdot(x + 4) + (2^{2})^{3} : 2^{5}\)
E:
P: Resolvemos las potencias: \((2^{3})^{2} : 2^{4} = 2^{6} : 2^{4} = 2^{2} = 4\) y \((2^{2})^{3} : 2^{5} = 2^{6} : 2^{5} = 2\)
P: Aplicamos la propiedad distributiva: \(5x + 10 - 4 = 3x + 12 + 2\)
P: Agrupamos: \(5x + 6 = 3x + 14\)
P: \(5x - 3x = 14 - 6 \Rightarrow 2x = 8 \Rightarrow x = 8 : 2 = 4\)
P: Verificamos: \(5\cdot(4 + 2) - 4 = 30 - 4 = 26\) y \(3\cdot(4 + 4) + 2 = 24 + 2 = 26\) ✓
A: \(x = 4\)
## Sistema sexagesimal (1,5 puntos)
V: videos/p/1/pend-1-m1-ej4.mp4 | 4 min
T: Resolver el siguiente cálculo combinado: (12° 25' 40" + 8° 34' 50") · 3 − 45° 18' 36" : 4 =
E:
P: Primero el paréntesis (suma): 12° 25' 40" + 8° 34' 50" = 20° 59' 90". Como 90" es más de 60, 90" = 1' 30": queda 20° 60' 30". Y 60' = 1°: queda **21° 0' 30"**
P: Multiplicamos por 3: 21° 0' 30" · 3 = 63° 0' 90" = **63° 1' 30"**
P: Dividimos 45° 18' 36" : 4. Grados: 45 : 4 = 11 y sobra 1° = 60', que se suma a los minutos: 60' + 18' = 78'
P: Minutos: 78 : 4 = 19 y sobran 2' = 120", que se suman a los segundos: 120" + 36" = 156"
P: Segundos: 156 : 4 = 39. El resultado de la división es **11° 19' 39"**
P: Restamos: 63° 1' 30" − 11° 19' 39". Como 30" es menos que 39" y 1' es menos que 19', pedimos prestado: 63° 1' 30" = 62° 61' 30" = 62° 60' 90"
P: 62° 60' 90" − 11° 19' 39" = 51° 41' 51"
A: **51° 41' 51"**
## Mediatriz y bisectriz (1,5 puntos)
V: videos/p/1/pend-1-m1-ej5.mp4 | 2 min
T: Con regla y compás, trazar la mediatriz del segmento AB y la bisectriz del ángulo aÔb.
T: {geo:470,175 | 1:sgb 30,150,210,150 | 1:pt 30,150,-6,16 A | 1:pt 210,150,6,16 B | 1:ry 330,150,450,150 | 1:ry 330,150,371,37.2 | 1:pt 330,150,-6,16 O | 1:tx 455,166 a | 1:tx 383.8,29.7 b}
E: Mediatriz del segmento AB
P: Medimos el segmento: AB = 6 cm.
P: Con el compás en A, con una abertura **mayor que la mitad** de AB, trazamos un arco arriba y otro abajo del segmento.
P: Con la **misma abertura**, ahora con el compás en B, trazamos otros dos arcos que corten a los anteriores.
P: Unimos con la regla los dos puntos donde se cortan los arcos: esa recta es la **mediatriz**. Pasa por el punto medio M, a 3 cm de cada extremo, y forma 90° con AB.
A: La mediatriz es perpendicular a AB y la corta en su punto medio, a 3 cm de A y de B.
G: geo 260,215 | 1:sgb 40,110,220,110 | 1:pt 40,110,-10,-10 A | 1:pt 220,110,8,-10 B | 1:txb 70,128 6 cm | 2:ca 40,110,110,20,60 | 2:ca 40,110,110,-60,-20 | 3:ca 220,110,110,120,160 | 3:ca 220,110,110,200,240 | 4:ln 130,18,130,202 | 4:pt 130,46.8,10,-6  | 4:pt 130,173.2,10,6  | 4:pt 130,110,10,14 M | 4:ra 130,110,0,11
E: Bisectriz del ángulo aÔb
P: Medimos el ángulo con el transportador: 70°.
P: Con el compás en el vértice O, trazamos un arco que corte a los dos lados del ángulo.
P: Desde cada uno de esos dos puntos, con la misma abertura, trazamos arcos que se corten dentro del ángulo.
P: Unimos O con el punto donde se cortan los arcos: esa semirrecta es la **bisectriz**. Divide al ángulo de 70° en dos de 35°.
A: La bisectriz deja dos ángulos de 35° cada uno.
G: geo 260,175 | 1:ry 40,150,248,150 | 1:ry 40,150,86.6,22 | 1:pt 40,150,-12,4 O | 1:tx 242,166 a | 1:tx 74.6,30 b | 2:ca 40,150,90,-8,78 | 3:ca 130,150,80,58.2,92.2 | 3:ca 70.8,65.4,80,-22.2,11.8 | 3:pt 150.5,72.7,10,-6  | 4:sgb 40,150,199.6,38.2 | 4:an 40,150,0,35,46,64 35° | 4:anb 40,150,35,70,56,74 35°
## Triángulos (1 punto)
V: videos/p/1/pend-1-m1-ej6.mp4 | 2 min
T: Construir el triángulo ABC, sabiendo que AB = 6 cm, el ángulo A mide 50° y el ángulo B mide 70°. Luego, calcular la medida del ángulo restante.
E:
P: Trazamos AB = 6 cm con la regla.
P: Con el transportador, marcamos un ángulo de 50° en A y trazamos una semirrecta.
P: Con el transportador, marcamos un ángulo de 70° en B y trazamos otra semirrecta, del mismo lado que la anterior.
P: El punto donde se cruzan las dos semirrectas es C. Unimos para completar el triángulo.
P: Los tres ángulos interiores de un triángulo suman 180°: \(\hat{c} = 180° - 50° - 70° = 60°\). Podés comprobarlo midiendo con el transportador.
A: Triángulo ABC construido. El ángulo restante mide \(\hat{c} = 60°\).
G: geo 208,200 | 1:sgb 30,170,168,170 | 1:pt 30,170,-10,6 A | 1:pt 168,170,10,6 B | 1:txb 99,187 6 cm | 2:ds 30,170,142.3,36.1 | 2:an 30,170,0,50,24,40 50° | 3:ds 168,170,117.7,31.8 | 3:anb 168,170,110,180,24,40 70° | 4:pt 126.3,55.3,10,-8 C | 4:sgb 30,170,126.3,55.3 | 4:sgb 168,170,126.3,55.3 | 4:ang 126.3,55.3,230,290,20,36 60°
## Números racionales (1,5 puntos)
V: videos/p/1/pend-1-m1-ej7.mp4 | 2 min
T: Resolver (expresar el resultado como fracción irreducible): \(\left(\frac{1}{2} + \frac{1}{3}\right)\cdot\frac{6}{5} + \left(\frac{2}{3}\right)^{2} : \frac{4}{9} - \frac{1}{4} =\)
E:
P: Separamos en términos: \(\left(\frac{1}{2} + \frac{1}{3}\right)\cdot\frac{6}{5}\) ; \(+\left(\frac{2}{3}\right)^{2} : \frac{4}{9}\) ; \(-\frac{1}{4}\)
P: Paréntesis: \(\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}\). Multiplicamos: \(\frac{5}{6}\cdot\frac{6}{5} = \frac{30}{30} = 1\)
P: Potencia: \(\left(\frac{2}{3}\right)^{2} = \frac{4}{9}\). Dividimos: \(\frac{4}{9} : \frac{4}{9} = 1\)
P: Juntamos los resultados: \(1 + 1 - \frac{1}{4} = 2 - \frac{1}{4} = \frac{8}{4} - \frac{1}{4} = \frac{7}{4}\)
A: \(\frac{7}{4}\)

# n2p | 1 | Modelo 2 (2025) | pdf/1-anio-2025-modelo-2.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen). Los ejercicios 5 y 6 se hacen en la hoja del examen, con regla, compás y transportador; los demás, en hoja aparte y con todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Números naturales (1,5 puntos)
V: videos/p/1/pend-1-m2-ej1.mp4 | 3 min
T: Resolver aplicando propiedades de la potenciación y de la radicación:
T: **a.** \((7^{6}\cdot 7^{5}) : (7^{3})^{3} + \sqrt{3}\cdot\sqrt{27} - \sqrt[3]{128} : \sqrt[3]{16} + 9^{0} =\)
T: **b.** \([(2^{5})^{2} : 2^{7} + 2\cdot 6] : 4 + \sqrt{5^{2} + 12^{2}} =\)
E: a.
P: Separamos en términos: \((7^{6}\cdot 7^{5}) : (7^{3})^{3}\) ; \(+\sqrt{3}\cdot\sqrt{27}\) ; \(-\sqrt[3]{128} : \sqrt[3]{16}\) ; \(+\,9^{0}\)
P: Producto de igual base (se suman los exponentes): \(7^{6}\cdot 7^{5} = 7^{11}\). Potencia de potencia (se multiplican): \((7^{3})^{3} = 7^{9}\). Cociente de igual base (se restan): \(7^{11} : 7^{9} = 7^{2} = 49\)
P: Las raíces no son exactas por separado, así que las juntamos en una sola (mismo índice): \(\sqrt{3}\cdot\sqrt{27} = \sqrt{3\cdot 27} = \sqrt{81} = 9\)
P: Lo mismo con la división: \(\sqrt[3]{128} : \sqrt[3]{16} = \sqrt[3]{128 : 16} = \sqrt[3]{8} = 2\)
P: Todo número (distinto de 0) elevado a la 0 da 1: \(9^{0} = 1\)
P: Juntamos los resultados: \(49 + 9 - 2 + 1 = 57\)
A: \(57\)
E: b.
P: Dentro del corchete. Potencia de potencia: \((2^{5})^{2} = 2^{10}\). Cociente de igual base: \(2^{10} : 2^{7} = 2^{3} = 8\)
P: \(2\cdot 6 = 12\), entonces el corchete queda \([8 + 12] = 20\)
P: \(20 : 4 = 5\)
P: Primero resolvemos lo que está dentro de la raíz: \(\sqrt{5^{2} + 12^{2}} = \sqrt{25 + 144} = \sqrt{169} = 13\)
P: Juntamos los resultados: \(5 + 13 = 18\)
A: \(18\)
## Números naturales: situación problemática (1,5 puntos)
V: videos/p/1/pend-1-m2-ej2.mp4 | 2 min y medio
T: Una florería tiene 48 rosas, 72 claveles y 60 margaritas. Quiere armar la mayor cantidad posible de ramos iguales, usando todas las flores y sin que sobre ninguna. ¿Cuántos ramos puede armar y cuántas flores de cada tipo lleva cada ramo?
E:
P: Hay que repartir 48, 72 y 60 en partes iguales sin que sobre nada, y en la mayor cantidad posible de ramos: buscamos el mayor número que divide a los tres. Se busca el **D.C.M.**
P: Descomponemos en factores primos: \(48 = 2^{4}\cdot 3\) ; \(72 = 2^{3}\cdot 3^{2}\) ; \(60 = 2^{2}\cdot 3\cdot 5\)
P: Para el D.C.M. tomamos solo los factores comunes con el menor exponente: \(2^{2}\cdot 3 = 4\cdot 3 = 12\)
P: Cada ramo lleva: \(48 : 12 = 4\) rosas, \(72 : 12 = 6\) claveles y \(60 : 12 = 5\) margaritas.
A: Puede armar **12 ramos**, cada uno con **4 rosas, 6 claveles y 5 margaritas**.
## Ecuaciones (1,5 puntos)
V: videos/p/1/pend-1-m2-ej3.mp4 | 2 min
T: Resolver la siguiente ecuación y verificar: \(4\cdot(x + 3) - 3^{5} : 3^{3} = 2\cdot(x + 5) + (5^{2})^{2} : 5^{3}\)
E:
P: Resolvemos las potencias: \(3^{5} : 3^{3} = 3^{2} = 9\) y \((5^{2})^{2} : 5^{3} = 5^{4} : 5^{3} = 5\)
P: Aplicamos la propiedad distributiva: \(4x + 12 - 9 = 2x + 10 + 5\)
P: Agrupamos: \(4x + 3 = 2x + 15\)
P: \(4x - 2x = 15 - 3 \Rightarrow 2x = 12 \Rightarrow x = 12 : 2 = 6\)
P: Verificamos: \(4\cdot(6 + 3) - 9 = 36 - 9 = 27\) y \(2\cdot(6 + 5) + 5 = 22 + 5 = 27\) ✓
A: \(x = 6\)
## Sistema sexagesimal (1,5 puntos)
V: videos/p/1/pend-1-m2-ej4.mp4 | 3 min
T: Resolver el siguiente cálculo combinado: (15° 37' 25" + 9° 48' 50") · 2 − 38° 25' 30" : 5 =
E:
P: Primero el paréntesis (suma): 15° 37' 25" + 9° 48' 50" = 24° 85' 75". Como 75" es más de 60, 75" = 1' 15": queda 24° 86' 15". Y 86' = 1° 26': queda **25° 26' 15"**
P: Multiplicamos por 2: 25° 26' 15" · 2 = **50° 52' 30"**
P: Dividimos 38° 25' 30" : 5. Grados: 38 : 5 = 7 y sobran 3° = 180', que se suman a los minutos: 180' + 25' = 205'
P: Minutos: 205 : 5 = 41 y no sobra nada.
P: Segundos: 30 : 5 = 6. El resultado de la división es **7° 41' 6"**
P: Restamos: 50° 52' 30" − 7° 41' 6" = 43° 11' 24" (acá no hace falta pedir prestado).
A: **43° 11' 24"**
## Mediatriz y bisectriz (1,5 puntos)
V: videos/p/1/pend-1-m2-ej5.mp4 | 2 min
T: Con regla y compás, trazar la mediatriz del segmento MN y la bisectriz del ángulo rP̂s.
T: {geo:470,175 | 1:sgb 30,150,210,150 | 1:pt 30,150,-6,16 M | 1:pt 210,150,6,16 N | 1:ry 330,150,450,150 | 1:ry 330,150,270,46.1 | 1:pt 330,150,-6,16 P | 1:tx 455,166 r | 1:tx 276,39.1 s}
E: Mediatriz del segmento MN
P: Medimos el segmento: MN = 7 cm.
P: Con el compás en M, con una abertura **mayor que la mitad** de MN, trazamos un arco arriba y otro abajo del segmento.
P: Con la **misma abertura**, ahora con el compás en N, trazamos otros dos arcos que corten a los anteriores.
P: Unimos con la regla los dos puntos donde se cortan los arcos: esa recta es la **mediatriz**. Pasa por el punto medio, a 3,5 cm de cada extremo, y forma 90° con MN.
A: La mediatriz es perpendicular a MN y la corta en su punto medio, a 3,5 cm de M y de N.
G: geo 260,215 | 1:sgb 40,110,220,110 | 1:pt 40,110,-10,-10 M | 1:pt 220,110,8,-10 N | 1:txb 70,128 7 cm | 2:ca 40,110,110,20,60 | 2:ca 40,110,110,-60,-20 | 3:ca 220,110,110,120,160 | 3:ca 220,110,110,200,240 | 4:ln 130,18,130,202 | 4:pt 130,46.8,10,-6  | 4:pt 130,173.2,10,6  | 4:pt 130,110,10,14  | 4:ra 130,110,0,11
E: Bisectriz del ángulo rP̂s
P: Medimos el ángulo con el transportador: 120°.
P: Con el compás en el vértice P, trazamos un arco que corte a los dos lados del ángulo.
P: Desde cada uno de esos dos puntos, con la misma abertura, trazamos arcos que se corten dentro del ángulo.
P: Unimos P con el punto donde se cortan los arcos: esa semirrecta es la **bisectriz**. Divide al ángulo de 120° en dos de 60°.
A: La bisectriz deja dos ángulos de 60° cada uno.
G: geo 300,175 | 1:ry 150,150,288,150 | 1:ry 150,150,76.1,22 | 1:pt 150,150,-12,4 P | 1:tx 282,166 r | 1:tx 64.1,30 s | 2:ca 150,150,90,-8,128 | 3:ca 240,150,115,85.7,119.7 | 3:ca 105,72.1,115,0.3,34.3 | 3:pt 214.8,37.8,10,-6  | 4:sgb 150,150,228.5,14 | 4:an 150,150,0,60,46,64 60° | 4:anb 150,150,60,120,56,74 60°
## Triángulos (1 punto)
V: videos/p/1/pend-1-m2-ej6.mp4 | 1 min y medio
T: Construir el triángulo DEF, sabiendo que DE = 7 cm, el ángulo D mide 40° y el ángulo E mide 65°. Luego, calcular la medida del ángulo restante.
E:
P: Trazamos DE = 7 cm con la regla.
P: Con el transportador, marcamos un ángulo de 40° en D y trazamos una semirrecta.
P: Con el transportador, marcamos un ángulo de 65° en E y trazamos otra semirrecta, del mismo lado que la anterior.
P: El punto donde se cruzan las dos semirrectas es F. Unimos para completar el triángulo.
P: Los tres ángulos interiores de un triángulo suman 180°: \(\hat{f} = 180° - 40° - 65° = 75°\). Podés comprobarlo midiendo con el transportador.
A: Triángulo DEF construido. El ángulo restante mide \(\hat{f} = 75°\).
G: geo 231,200 | 1:sgb 30,170,191,170 | 1:pt 30,170,-10,6 D | 1:pt 191,170,10,6 E | 1:txb 110.5,187 7 cm | 2:ds 30,170,164.9,56.8 | 2:an 30,170,0,40,24,40 40° | 3:ds 191,170,135.2,50.2 | 3:anb 191,170,115,180,24,40 65° | 4:pt 145.7,72.9,10,-8 F | 4:sgb 30,170,145.7,72.9 | 4:sgb 191,170,145.7,72.9 | 4:ang 145.7,72.9,220,295,20,36 75°
## Números racionales (1,5 puntos)
V: videos/p/1/pend-1-m2-ej7.mp4 | 2 min
T: Resolver (expresar el resultado como fracción irreducible): \(\left(\frac{3}{4} - \frac{1}{2}\right)\cdot\frac{8}{3} + \left(\frac{3}{5}\right)^{2} : \frac{9}{10} - \frac{1}{5} =\)
E:
P: Separamos en términos: \(\left(\frac{3}{4} - \frac{1}{2}\right)\cdot\frac{8}{3}\) ; \(+\left(\frac{3}{5}\right)^{2} : \frac{9}{10}\) ; \(-\frac{1}{5}\)
P: Paréntesis: \(\frac{3}{4} - \frac{1}{2} = \frac{3}{4} - \frac{2}{4} = \frac{1}{4}\). Multiplicamos: \(\frac{1}{4}\cdot\frac{8}{3} = \frac{8}{12} = \frac{2}{3}\)
P: Potencia: \(\left(\frac{3}{5}\right)^{2} = \frac{9}{25}\). Dividimos (multiplicamos por la fracción inversa): \(\frac{9}{25} : \frac{9}{10} = \frac{9}{25}\cdot\frac{10}{9} = \frac{10}{25} = \frac{2}{5}\)
P: Juntamos los resultados: \(\frac{2}{3} + \frac{2}{5} - \frac{1}{5} = \frac{2}{3} + \frac{1}{5} = \frac{10}{15} + \frac{3}{15} = \frac{13}{15}\)
A: \(\frac{13}{15}\)

# k1 | 2 | Modelo 1 (2024) | pdf/2-anio-2024-modelo-1.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen). Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Números naturales (2 puntos)
V: videos/p/2/pend-2-m1-ej1.mp4 | 2 min
T: Resolver aplicando las propiedades de la potenciación: \((3^{12}\cdot 3^{5}) : (3^{4})^{4} + (5^{3})^{2} : 5^{4}\cdot 2 - \sqrt{7^{2} + 51} + 4^{0} =\)
E:
P: Separamos en términos: \((3^{12}\cdot 3^{5}) : (3^{4})^{4}\) ; \(+\,(5^{3})^{2} : 5^{4}\cdot 2\) ; \(-\sqrt{7^{2} + 51}\) ; \(+\,4^{0}\)
P: Primer término. Producto de igual base (se suman los exponentes): \(3^{12}\cdot 3^{5} = 3^{17}\). Potencia de potencia (se multiplican): \((3^{4})^{4} = 3^{16}\). Cociente de igual base (se restan): \(3^{17} : 3^{16} = 3^{1} = 3\)
P: Segundo término: \((5^{3})^{2} = 5^{6}\) ; \(5^{6} : 5^{4} = 5^{2} = 25\) ; \(25\cdot 2 = 50\)
P: Tercer término. Primero resolvemos lo que está dentro de la raíz: \(\sqrt{7^{2} + 51} = \sqrt{49 + 51} = \sqrt{100} = 10\)
P: Cuarto término. Todo número (distinto de 0) elevado a la 0 da 1: \(4^{0} = 1\)
P: Juntamos los resultados: \(3 + 50 - 10 + 1 = 44\)
A: \(44\)
## Números enteros (2 puntos)
V: videos/p/2/pend-2-m1-ej2.mp4 | 2 min
T: Resolver aplicando las propiedades de la potenciación y de la radicación: \((-2)^{5}\cdot(-2)^{3} : (-2)^{6} - \sqrt[3]{-8}\cdot\sqrt[3]{-27} + \sqrt{\sqrt{256}} + [(-3)^{2}]^{3} : (-3)^{5} - 5\cdot(-2) =\)
E:
P: Igual base: \((-2)^{5}\cdot(-2)^{3} : (-2)^{6} = (-2)^{5 + 3 - 6} = (-2)^{2} = 4\) (exponente par: da positivo)
P: \(\sqrt[3]{-8}\cdot\sqrt[3]{-27} = (-2)\cdot(-3) = 6\) (también se puede hacer \(\sqrt[3]{(-8)\cdot(-27)} = \sqrt[3]{216} = 6\)). Con el signo menos de adelante: \(-6\)
P: Raíz de raíz (se multiplican los índices): \(\sqrt{\sqrt{256}} = \sqrt[4]{256} = 4\), porque \(4^{4} = 256\)
P: Potencia de potencia: \([(-3)^{2}]^{3} = (-3)^{6}\) ; cociente de igual base: \((-3)^{6} : (-3)^{5} = (-3)^{1} = -3\)
P: Regla de los signos: \(-5\cdot(-2) = +10\)
P: Juntamos los resultados: \(4 - 6 + 4 - 3 + 10 = 9\)
A: \(9\)
## Ecuaciones en ℤ (2 puntos: 1 punto cada una)
V: videos/p/2/pend-2-m1-ej3.mp4 | 2 min y medio
T: Resolver las siguientes ecuaciones y verificar:
T: **a.** \((x - 4)^{2} - x^{2} = (-2)^{3}\)
T: **b.** \(-3\cdot(2x - 5) + 4 = 2\cdot(x + 4) - 3\cdot(x - 7)\)
E: a. \((x - 4)^{2} - x^{2} = (-2)^{3}\)
P: Desarrollamos el cuadrado de binomio: \((x - 4)^{2} = x^{2} - 8x + 16\). Además \((-2)^{3} = -8\)
P: \(x^{2} - 8x + 16 - x^{2} = -8 \Rightarrow -8x + 16 = -8\)
P: \(-8x = -8 - 16 \Rightarrow -8x = -24 \Rightarrow x = -24 : (-8) = 3\)
P: Verificamos: \((3 - 4)^{2} - 3^{2} = 1 - 9 = -8\) y \((-2)^{3} = -8\) ✓
A: \(x = 3\)
E: b. \(-3\cdot(2x - 5) + 4 = 2\cdot(x + 4) - 3\cdot(x - 7)\)
P: Aplicamos la propiedad distributiva en ambos miembros: \(-6x + 15 + 4 = 2x + 8 - 3x + 21\)
P: Agrupamos: \(-6x + 19 = -x + 29\)
P: \(-6x + x = 29 - 19 \Rightarrow -5x = 10 \Rightarrow x = 10 : (-5) = -2\)
P: Verificamos: \(-3\cdot(-4 - 5) + 4 = -3\cdot(-9) + 4 = 31\) y \(2\cdot(-2 + 4) - 3\cdot(-2 - 7) = 4 + 27 = 31\) ✓
A: \(x = -2\)
## Números racionales (2 puntos)
V: videos/p/2/pend-2-m1-ej4.mp4 | 2 min
T: Resolver aplicando propiedades (expresar el resultado como fracción irreducible): \(\left[0,5 + \left(\frac{2}{3}\right)^{2}\right] : \frac{17}{9} - \sqrt{\frac{16}{25}}\cdot\frac{5}{8} + \left(\frac{3}{4}\right)^{5}\cdot\left(\frac{3}{4}\right)^{-3} : \left(\frac{3}{4}\right)^{4} =\)
E:
P: Pasamos el decimal a fracción: \(0,5 = \frac{5}{10} = \frac{1}{2}\)
P: Dentro del corchete: \(\left(\frac{2}{3}\right)^{2} = \frac{4}{9}\) ; \(\frac{1}{2} + \frac{4}{9} = \frac{9}{18} + \frac{8}{18} = \frac{17}{18}\)
P: Dividimos (multiplicamos por la fracción inversa): \(\frac{17}{18} : \frac{17}{9} = \frac{17}{18}\cdot\frac{9}{17} = \frac{9}{18} = \frac{1}{2}\)
P: \(\sqrt{\frac{16}{25}} = \frac{4}{5}\) ; \(\frac{4}{5}\cdot\frac{5}{8} = \frac{20}{40} = \frac{1}{2}\)
P: Igual base, sumamos y restamos los exponentes: \(\left(\frac{3}{4}\right)^{5 + (-3) - 4} = \left(\frac{3}{4}\right)^{-2}\)
P: Exponente negativo: invertimos la base y el exponente pasa a positivo: \(\left(\frac{4}{3}\right)^{2} = \frac{16}{9}\)
P: Juntamos los resultados: \(\frac{1}{2} - \frac{1}{2} + \frac{16}{9} = \frac{16}{9}\)
A: \(\frac{16}{9}\)
## Ecuaciones en ℚ (2 puntos)
V: videos/p/2/pend-2-m1-ej5.mp4 | 1 min y medio
T: Resolver la siguiente ecuación y verificar: \(\frac{2}{3}x - 0,5 = (-0,5)^{2} + \sqrt{\frac{9}{16}}\)
E:
P: Pasamos los decimales a fracción: \(0,5 = \frac{1}{2}\) y \((-0,5)^{2} = \left(-\frac{1}{2}\right)^{2} = \frac{1}{4}\)
P: \(\sqrt{\frac{9}{16}} = \frac{3}{4}\). Segundo miembro: \(\frac{1}{4} + \frac{3}{4} = 1\)
P: \(\frac{2}{3}x - \frac{1}{2} = 1 \Rightarrow \frac{2}{3}x = 1 + \frac{1}{2} = \frac{3}{2}\)
P: \(x = \frac{3}{2} : \frac{2}{3} = \frac{3}{2}\cdot\frac{3}{2} = \frac{9}{4}\)
P: Verificamos: \(\frac{2}{3}\cdot\frac{9}{4} - \frac{1}{2} = \frac{3}{2} - \frac{1}{2} = 1\) ✓
A: \(x = \frac{9}{4}\)

# k2 | 2 | Modelo 2 (2024) | pdf/2-anio-2024-modelo-2.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen). Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Números naturales (2 puntos)
V: videos/p/2/pend-2-m2-ej1.mp4 | 1 min y medio
T: Resolver aplicando las propiedades de la potenciación: \((2^{9}\cdot 2^{6}) : (2^{3})^{4} + (4^{2})^{3} : 4^{4}\cdot 3 - \sqrt{8^{2} + 36} + 9^{0} =\)
E:
P: Separamos en términos: \((2^{9}\cdot 2^{6}) : (2^{3})^{4}\) ; \(+\,(4^{2})^{3} : 4^{4}\cdot 3\) ; \(-\sqrt{8^{2} + 36}\) ; \(+\,9^{0}\)
P: Primer término. Producto de igual base (se suman los exponentes): \(2^{9}\cdot 2^{6} = 2^{15}\). Potencia de potencia (se multiplican): \((2^{3})^{4} = 2^{12}\). Cociente de igual base (se restan): \(2^{15} : 2^{12} = 2^{3} = 8\)
P: Segundo término: \((4^{2})^{3} = 4^{6}\) ; \(4^{6} : 4^{4} = 4^{2} = 16\) ; \(16\cdot 3 = 48\)
P: Tercer término. Primero resolvemos lo que está dentro de la raíz: \(\sqrt{8^{2} + 36} = \sqrt{64 + 36} = \sqrt{100} = 10\)
P: Cuarto término. Todo número (distinto de 0) elevado a la 0 da 1: \(9^{0} = 1\)
P: Juntamos los resultados: \(8 + 48 - 10 + 1 = 47\)
A: \(47\)
## Números enteros (2 puntos)
V: videos/p/2/pend-2-m2-ej2.mp4 | 2 min
T: Resolver aplicando las propiedades de la potenciación y de la radicación: \((-3)^{4}\cdot(-3)^{3} : (-3)^{5} - \sqrt[3]{-4}\cdot\sqrt[3]{-16} + \sqrt{\sqrt{81}} + [(-2)^{3}]^{2} : (-2)^{5} - 4\cdot(-3) =\)
E:
P: Igual base: \((-3)^{4}\cdot(-3)^{3} : (-3)^{5} = (-3)^{4 + 3 - 5} = (-3)^{2} = 9\) (exponente par: da positivo)
P: Estas raíces no son exactas por separado, así que las juntamos en una sola (mismo índice): \(\sqrt[3]{-4}\cdot\sqrt[3]{-16} = \sqrt[3]{(-4)\cdot(-16)} = \sqrt[3]{64} = 4\). Con el signo menos de adelante: \(-4\)
P: Raíz de raíz (se multiplican los índices): \(\sqrt{\sqrt{81}} = \sqrt[4]{81} = 3\), porque \(3^{4} = 81\)
P: Potencia de potencia: \([(-2)^{3}]^{2} = (-2)^{6}\) ; cociente de igual base: \((-2)^{6} : (-2)^{5} = (-2)^{1} = -2\)
P: Regla de los signos: \(-4\cdot(-3) = +12\)
P: Juntamos los resultados: \(9 - 4 + 3 - 2 + 12 = 18\)
A: \(18\)
## Ecuaciones en ℤ (2 puntos: 1 punto cada una)
V: videos/p/2/pend-2-m2-ej3.mp4 | 2 min
T: Resolver las siguientes ecuaciones y verificar:
T: **a.** \((x + 5)^{2} - x^{2} = -3\cdot 5\)
T: **b.** \(4\cdot(3x - 2) - 5 = -2\cdot(x - 6) + 3\cdot(x - 1)\)
E: a. \((x + 5)^{2} - x^{2} = -3\cdot 5\)
P: Desarrollamos el cuadrado de binomio: \((x + 5)^{2} = x^{2} + 10x + 25\). Además \(-3\cdot 5 = -15\)
P: \(x^{2} + 10x + 25 - x^{2} = -15 \Rightarrow 10x + 25 = -15\)
P: \(10x = -15 - 25 \Rightarrow 10x = -40 \Rightarrow x = -40 : 10 = -4\)
P: Verificamos: \((-4 + 5)^{2} - (-4)^{2} = 1 - 16 = -15\) y \(-3\cdot 5 = -15\) ✓
A: \(x = -4\)
E: b. \(4\cdot(3x - 2) - 5 = -2\cdot(x - 6) + 3\cdot(x - 1)\)
P: Aplicamos la propiedad distributiva en ambos miembros: \(12x - 8 - 5 = -2x + 12 + 3x - 3\)
P: Agrupamos: \(12x - 13 = x + 9\)
P: \(12x - x = 9 + 13 \Rightarrow 11x = 22 \Rightarrow x = 22 : 11 = 2\)
P: Verificamos: \(4\cdot(6 - 2) - 5 = 16 - 5 = 11\) y \(-2\cdot(2 - 6) + 3\cdot(2 - 1) = 8 + 3 = 11\) ✓
A: \(x = 2\)
## Números racionales (2 puntos)
V: videos/p/2/pend-2-m2-ej4.mp4 | 2 min
T: Resolver aplicando propiedades (expresar el resultado como fracción irreducible): \(\left[0,2 + \left(\frac{1}{2}\right)^{2}\right] : \frac{9}{10} - \sqrt{\frac{9}{49}}\cdot\frac{7}{6} + \left(\frac{2}{5}\right)^{4}\cdot\left(\frac{2}{5}\right)^{-1} : \left(\frac{2}{5}\right)^{5} =\)
E:
P: Pasamos el decimal a fracción: \(0,2 = \frac{2}{10} = \frac{1}{5}\)
P: Dentro del corchete: \(\left(\frac{1}{2}\right)^{2} = \frac{1}{4}\) ; \(\frac{1}{5} + \frac{1}{4} = \frac{4}{20} + \frac{5}{20} = \frac{9}{20}\)
P: Dividimos (multiplicamos por la fracción inversa): \(\frac{9}{20} : \frac{9}{10} = \frac{9}{20}\cdot\frac{10}{9} = \frac{10}{20} = \frac{1}{2}\)
P: \(\sqrt{\frac{9}{49}} = \frac{3}{7}\) ; \(\frac{3}{7}\cdot\frac{7}{6} = \frac{21}{42} = \frac{1}{2}\)
P: Igual base, sumamos y restamos los exponentes: \(\left(\frac{2}{5}\right)^{4 + (-1) - 5} = \left(\frac{2}{5}\right)^{-2}\)
P: Exponente negativo: invertimos la base y el exponente pasa a positivo: \(\left(\frac{5}{2}\right)^{2} = \frac{25}{4}\)
P: Juntamos los resultados: \(\frac{1}{2} - \frac{1}{2} + \frac{25}{4} = \frac{25}{4}\)
A: \(\frac{25}{4}\)
## Ecuaciones en ℚ (2 puntos)
V: videos/p/2/pend-2-m2-ej5.mp4 | 1 min y medio
T: Resolver la siguiente ecuación y verificar: \(\frac{3}{4}x - 0,25 = (-0,5)^{2} + \sqrt{\frac{4}{25}}\)
E:
P: Pasamos los decimales a fracción: \(0,25 = \frac{25}{100} = \frac{1}{4}\) y \((-0,5)^{2} = \left(-\frac{1}{2}\right)^{2} = \frac{1}{4}\)
P: \(\sqrt{\frac{4}{25}} = \frac{2}{5}\). Segundo miembro: \(\frac{1}{4} + \frac{2}{5} = \frac{5}{20} + \frac{8}{20} = \frac{13}{20}\)
P: \(\frac{3}{4}x - \frac{1}{4} = \frac{13}{20} \Rightarrow \frac{3}{4}x = \frac{13}{20} + \frac{5}{20} = \frac{18}{20} = \frac{9}{10}\)
P: \(x = \frac{9}{10} : \frac{3}{4} = \frac{9}{10}\cdot\frac{4}{3} = \frac{36}{30} = \frac{6}{5}\)
P: Verificamos: \(\frac{3}{4}\cdot\frac{6}{5} - \frac{1}{4} = \frac{18}{20} - \frac{5}{20} = \frac{13}{20}\) ✓
A: \(x = \frac{6}{5}\)

# r1 | 4 | Modelo 1 (2024) | pdf/4-anio-2024-modelo-1.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen). Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Función lineal (2 puntos)
V: videos/p/4/pend-4-m1-ej1.mp4 | 3 min
T: Hallar la ecuación de la recta solicitada en cada caso:
T: **a.** Recta que pasa por los puntos \((-1;\ -5)\) y \((2;\ 4)\).
T: **b.** Recta paralela a la recta del ítem a) que pasa por el punto \((-1;\ 2)\).
T: **c.** Hallar analíticamente las raíces de ambas funciones y graficar ambas rectas en un mismo sistema de ejes.
E: a. Recta que pasa por \((-1;\ -5)\) y \((2;\ 4)\)
P: Calculamos la pendiente: \(m = \frac{4 - (-5)}{2 - (-1)} = \frac{9}{3} = 3\)
P: Reemplazamos uno de los puntos, por ejemplo \((2;\ 4)\), en \(y = 3x + b\): \(4 = 3\cdot 2 + b \Rightarrow 4 = 6 + b \Rightarrow b = -2\)
A: \(y = 3x - 2\)
E: b. Recta paralela que pasa por \((-1;\ 2)\)
P: Las rectas paralelas tienen la **misma pendiente**: \(m = 3\).
P: Reemplazamos \((-1;\ 2)\) en \(y = 3x + b\): \(2 = 3\cdot(-1) + b \Rightarrow 2 = -3 + b \Rightarrow b = 5\)
A: \(y = 3x + 5\)
E: c. Raíces y gráfico
P: Raíz de la recta a): \(3x - 2 = 0 \Rightarrow 3x = 2 \Rightarrow x = \frac{2}{3}\)
P: Raíz de la recta b): \(3x + 5 = 0 \Rightarrow 3x = -5 \Rightarrow x = -\frac{5}{3}\)
P: Recta a): marcamos la ordenada al origen \((0;\ -2)\); con la pendiente 3 avanzamos 1 y subimos 3. Trazamos la recta: corta al eje \(x\) en \(\frac{2}{3}\).
P: Recta b): marcamos \((0;\ 5)\); avanzamos 1 y subimos 3. Trazamos la recta: corta al eje \(x\) en \(-\frac{5}{3}\). Las dos rectas son paralelas: nunca se cortan.
G: x -3..3 y -5..8 | 3:pt 0,-2 (0; -2) | 3:mv 0,-2,1,3 | 3:fn 3,-2 | 3:pt 2/3,0 | 4:pt 0,5 (0; 5) | 4:mv 0,5,1,3 | 4:fn 3,5 #2e8b57 | 4:pt -5/3,0
A: Raíces: \(x = \frac{2}{3}\) (recta a) y \(x = -\frac{5}{3}\) (recta b). Las rectas son paralelas.
## Sistemas de ecuaciones (2 puntos)
V: videos/p/4/pend-4-m1-ej2.mp4 | 2 min y medio
T: Resolver los siguientes sistemas con el método solicitado en cada caso. Luego graficar.
T: **a.** Método de igualación: \(\begin{cases} 2y = 2x + 6 \\ 3y + 6x = 27 \end{cases}\)
T: **b.** Método de sustitución: \(\begin{cases} 2y = 4x - 6 \\ 3y + 3x = 18 \end{cases}\)
E: a. Método de igualación
P: Despejamos \(y\) en la primera ecuación: \(y = \frac{2x + 6}{2} \Rightarrow y = x + 3\)
P: Despejamos \(y\) en la segunda: \(3y = 27 - 6x \Rightarrow y = 9 - 2x\)
P: Igualamos: \(x + 3 = 9 - 2x \Rightarrow x + 2x = 9 - 3 \Rightarrow 3x = 6 \Rightarrow x = 2\)
P: Reemplazamos \(x = 2\) en \(y = x + 3\): \(y = 2 + 3 = 5\)
P: Graficamos \(y = x + 3\): ordenada \((0;\ 3)\), avanzamos 1 y subimos 1.
P: Graficamos \(y = -2x + 9\): ordenada \((0;\ 9)\), avanzamos 1 y bajamos 2. Las rectas se cortan en \((2;\ 5)\) ✓
G: x -4..6 y -2..10 | 5:pt 0,3 (0; 3) | 5:mv 0,3,1,1 | 5:fn 1,3 | 6:pt 0,9 (0; 9) | 6:mv 0,9,1,-2 | 6:fn -2,9 #2e8b57 | 6:pt 2,5 (2; 5)
A: \(S = (2;\ 5)\). Es un sistema compatible determinado: las rectas se cortan en un punto.
E: b. Método de sustitución
P: Despejamos \(y\) de la primera ecuación: \(y = \frac{4x - 6}{2} \Rightarrow y = 2x - 3\)
P: Sustituimos en la segunda: \(3\,(2x - 3) + 3x = 18\)
P: Aplicamos la propiedad distributiva y resolvemos: \(6x - 9 + 3x = 18 \Rightarrow 9x = 27 \Rightarrow x = 3\)
P: Reemplazamos \(x = 3\): \(y = 2\cdot 3 - 3 = 3\)
P: Para graficar, despejamos \(y\) también en la segunda: \(3y = 18 - 3x \Rightarrow y = -x + 6\). Graficamos \(y = 2x - 3\): ordenada \((0;\ -3)\), avanzamos 1 y subimos 2.
P: Graficamos \(y = -x + 6\): ordenada \((0;\ 6)\), avanzamos 1 y bajamos 1. Las rectas se cortan en \((3;\ 3)\) ✓
G: x -2..7 y -4..7 | 5:pt 0,-3 (0; -3) | 5:mv 0,-3,1,2 | 5:fn 2,-3 | 6:pt 0,6 (0; 6) | 6:mv 0,6,1,-1 | 6:fn -1,6 #2e8b57 | 6:pt 3,3 (3; 3)
A: \(S = (3;\ 3)\). Es un sistema compatible determinado.
## Función cuadrática (2,5 puntos)
V: videos/p/4/pend-4-m1-ej3.mp4 | 3 min
T: Dada \(f(x) = x^2 - 8x + 12\), analizar y/o hallar lo pedido (para raíces y vértice se requiere procedimiento completo; en caso contrario, los ítems serán descalificados):
T: Dominio · Imagen · Raíces · Vértice · Eje de simetría · Ordenada al origen · Punto simétrico · Intervalo de crecimiento · Intervalo de decrecimiento · Forma canónica · Forma factorizada · Gráfico respetando TODOS los ítems anteriores
E: Raíces
P: Identificamos los coeficientes: \(a = 1\), \(b = -8\), \(c = 12\).
P: Usamos la fórmula resolvente: \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} = \frac{8 \pm \sqrt{64 - 48}}{2} = \frac{8 \pm \sqrt{16}}{2} = \frac{8 \pm 4}{2}\)
P: \(x_1 = \frac{8 + 4}{2} = 6\) y \(x_2 = \frac{8 - 4}{2} = 2\)
A: \(x_1 = 6\) y \(x_2 = 2\)
E: Vértice
P: \(x_v = \frac{-b}{2a} = \frac{8}{2} = 4\)
P: \(y_v = f(4) = 4^2 - 8\cdot 4 + 12 = 16 - 32 + 12 = -4\)
A: \(V = (4;\ -4)\)
E: Dominio, imagen, eje y ordenada al origen
P: Dominio: \(\mathbb{R}\)
P: Como \(a = 1 > 0\), la parábola abre hacia arriba y el valor más bajo es \(y_v = -4\). Imagen: \([-4;\ +\infty)\)
P: Eje de simetría: la recta vertical que pasa por el vértice, \(x = 4\)
P: Ordenada al origen: \(f(0) = 12\), o sea el punto \((0;\ 12)\)
P: Punto simétrico: \((0;\ 12)\) está 4 lugares a la izquierda del eje; su simétrico está 4 lugares a la derecha, a la misma altura: \((8;\ 12)\)
A: \(\text{Dom} = \mathbb{R}\) · \(\text{Im} = [-4;\ +\infty)\) · eje \(x = 4\) · ordenada \((0;\ 12)\) · punto simétrico \((8;\ 12)\)
E: Crecimiento, decrecimiento y formas
P: Como abre hacia arriba, baja hasta el vértice y después sube. Decrece en \((-\infty;\ 4)\) y crece en \((4;\ +\infty)\).
P: Forma canónica \(f(x) = a\,(x - x_v)^2 + y_v\): \(f(x) = (x - 4)^2 - 4\)
P: Forma factorizada \(f(x) = a\,(x - x_1)(x - x_2)\): \(f(x) = (x - 6)(x - 2)\)
A: Crece en \((4;\ +\infty)\) · decrece en \((-\infty;\ 4)\) · \(f(x) = (x - 4)^2 - 4\) · \(f(x) = (x - 6)(x - 2)\)
E: Gráfico
P: Marcamos las raíces \((2;\ 0)\) y \((6;\ 0)\).
P: Marcamos el vértice \((4;\ -4)\).
P: Trazamos el eje de simetría \(x = 4\) (punteado).
P: Marcamos la ordenada al origen \((0;\ 12)\).
P: Marcamos el punto simétrico \((8;\ 12)\).
P: Unimos todos los puntos con una curva suave: la parábola.
G: x -1..9 y -5..13 | 1:pt 2,0 (2; 0) | 1:pt 6,0 (6; 0) | 2:pt 4,-4 V(4; -4) | 3:vl 4 eje x = 4 | 4:pt 0,12 (0; 12) | 5:sg 0,12,8,12 | 5:pt 8,12 (8; 12) | 6:fn 1,-8,12
A: Parábola que abre hacia arriba, con vértice \((4;\ -4)\), raíces 2 y 6 y ordenada al origen 12.
## Ecuaciones de segundo grado (1,5 puntos)
V: videos/p/4/pend-4-m1-ej4.mp4 | 2 min y medio
T: Resolver la siguiente ecuación y verificar las soluciones obtenidas: \(\sqrt{-2\cdot(x + 3)^2 + 3x^2 + 10x + 19} = 5\)
E:
P: Elevamos ambos miembros al cuadrado para sacar la raíz: \(-2\cdot(x + 3)^2 + 3x^2 + 10x + 19 = 25\)
P: Desarrollamos el cuadrado del binomio: \((x + 3)^2 = x^2 + 6x + 9\)
P: Aplicamos la propiedad distributiva: \(-2x^2 - 12x - 18 + 3x^2 + 10x + 19 = 25\)
P: Agrupamos los términos semejantes: \(x^2 - 2x + 1 = 25 \Rightarrow x^2 - 2x - 24 = 0\)
P: Fórmula resolvente con \(a = 1\), \(b = -2\), \(c = -24\): \(x = \frac{2 \pm \sqrt{4 + 96}}{2} = \frac{2 \pm 10}{2}\)
P: \(x_1 = 6\) y \(x_2 = -4\). (Otra forma: \(x^2 - 2x + 1 = (x - 1)^2 = 25\), entonces \(x - 1 = 5\) o \(x - 1 = -5\).)
A: \(x_1 = 6\) y \(x_2 = -4\)
E: Verificación
P: Para \(x = 6\): \(-2\cdot 9^2 + 3\cdot 36 + 10\cdot 6 + 19 = -162 + 108 + 60 + 19 = 25\) y \(\sqrt{25} = 5\) ✓
P: Para \(x = -4\): \(-2\cdot(-1)^2 + 3\cdot 16 + 10\cdot(-4) + 19 = -2 + 48 - 40 + 19 = 25\) y \(\sqrt{25} = 5\) ✓
A: Las dos soluciones verifican: \(S = \{6;\ -4\}\)
## Números irracionales (2 puntos)
V: videos/p/4/pend-4-m1-ej5.mp4 | 3 min
T: Resolver hasta su mínima expresión: \((\sqrt{6} - \sqrt{2})^2 + \frac{\sqrt{24}\cdot\sqrt{6}}{\sqrt[4]{81}} - \frac{4\sqrt{3}}{\sqrt{6} + \sqrt{2}} =\)
E:
P: Separamos en términos y resolvemos cada uno por separado.
P: (i) Cuadrado de un binomio: \((\sqrt{6} - \sqrt{2})^2 = (\sqrt{6})^2 - 2\cdot\sqrt{6}\cdot\sqrt{2} + (\sqrt{2})^2 = 6 - 2\sqrt{12} + 2 = 8 - 2\sqrt{12}\)
P: Simplificamos: \(\sqrt{12} = \sqrt{4\cdot 3} = 2\sqrt{3}\), entonces \(8 - 2\cdot 2\sqrt{3} = 8 - 4\sqrt{3}\)
P: (ii) \(\sqrt{24}\cdot\sqrt{6} = \sqrt{144} = 12\) y \(\sqrt[4]{81} = 3\) (porque \(3^4 = 81\)). Entonces \(\frac{12}{3} = 4\)
P: (iii) Racionalizamos multiplicando por el conjugado: \(\frac{4\sqrt{3}}{\sqrt{6} + \sqrt{2}}\cdot\frac{\sqrt{6} - \sqrt{2}}{\sqrt{6} - \sqrt{2}} = \frac{4\sqrt{3}\,(\sqrt{6} - \sqrt{2})}{6 - 2} = \sqrt{3}\,(\sqrt{6} - \sqrt{2})\)
P: Distributiva y simplificación: \(\sqrt{18} - \sqrt{6} = 3\sqrt{2} - \sqrt{6}\) (porque \(\sqrt{18} = \sqrt{9\cdot 2} = 3\sqrt{2}\))
P: Juntamos todo: \(8 - 4\sqrt{3} + 4 - (3\sqrt{2} - \sqrt{6}) = 12 - 4\sqrt{3} - 3\sqrt{2} + \sqrt{6}\)
A: \(12 - 4\sqrt{3} - 3\sqrt{2} + \sqrt{6}\)

# r2 | 4 | Modelo 2 (2024) | pdf/4-anio-2024-modelo-2.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen). Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Función lineal (2 puntos)
V: videos/p/4/pend-4-m2-ej1.mp4 | 2 min
T: Hallar la ecuación de la recta solicitada en cada caso:
T: **a.** Recta que pasa por los puntos \((-3;\ -1)\) y \((1;\ 7)\).
T: **b.** Recta paralela a la recta del ítem a) que pasa por el punto \((3;\ -2)\).
T: **c.** Hallar analíticamente las raíces de ambas funciones y graficar ambas rectas en un mismo sistema de ejes.
E: a. Recta que pasa por \((-3;\ -1)\) y \((1;\ 7)\)
P: Calculamos la pendiente: \(m = \frac{7 - (-1)}{1 - (-3)} = \frac{8}{4} = 2\)
P: Reemplazamos \((1;\ 7)\) en \(y = 2x + b\): \(7 = 2\cdot 1 + b \Rightarrow 7 = 2 + b \Rightarrow b = 5\)
A: \(y = 2x + 5\)
E: b. Recta paralela que pasa por \((3;\ -2)\)
P: Las rectas paralelas tienen la **misma pendiente**: \(m = 2\).
P: Reemplazamos \((3;\ -2)\) en \(y = 2x + b\): \(-2 = 2\cdot 3 + b \Rightarrow -2 = 6 + b \Rightarrow b = -8\)
A: \(y = 2x - 8\)
E: c. Raíces y gráfico
P: Raíz de la recta a): \(2x + 5 = 0 \Rightarrow 2x = -5 \Rightarrow x = -\frac{5}{2}\)
P: Raíz de la recta b): \(2x - 8 = 0 \Rightarrow 2x = 8 \Rightarrow x = 4\)
P: Recta a): marcamos la ordenada al origen \((0;\ 5)\); con la pendiente 2 avanzamos 1 y subimos 2. Trazamos la recta: corta al eje \(x\) en \(-\frac{5}{2}\).
P: Recta b): marcamos \((0;\ -8)\); avanzamos 1 y subimos 2. Trazamos la recta: corta al eje \(x\) en 4. Las dos rectas son paralelas: nunca se cortan.
G: x -4..6 y -9..9 | 3:pt 0,5 (0; 5) | 3:mv 0,5,1,2 | 3:fn 2,5 | 3:pt -5/2,0 | 4:pt 0,-8 (0; -8) | 4:mv 0,-8,1,2 | 4:fn 2,-8 #2e8b57 | 4:pt 4,0
A: Raíces: \(x = -\frac{5}{2}\) (recta a) y \(x = 4\) (recta b). Las rectas son paralelas.
## Sistemas de ecuaciones (2 puntos)
V: videos/p/4/pend-4-m2-ej2.mp4 | 2 min y medio
T: Resolver los siguientes sistemas con el método solicitado en cada caso. Luego graficar.
T: **a.** Método de igualación: \(\begin{cases} 3y = 3x - 3 \\ 2y + 4x = 22 \end{cases}\)
T: **b.** Método de sustitución: \(\begin{cases} 2y = 6x + 2 \\ 2y + 2x = 18 \end{cases}\)
E: a. Método de igualación
P: Despejamos \(y\) en la primera ecuación: \(y = \frac{3x - 3}{3} \Rightarrow y = x - 1\)
P: Despejamos \(y\) en la segunda: \(2y = 22 - 4x \Rightarrow y = 11 - 2x\)
P: Igualamos: \(x - 1 = 11 - 2x \Rightarrow x + 2x = 11 + 1 \Rightarrow 3x = 12 \Rightarrow x = 4\)
P: Reemplazamos \(x = 4\) en \(y = x - 1\): \(y = 4 - 1 = 3\)
P: Graficamos \(y = x - 1\): ordenada \((0;\ -1)\), avanzamos 1 y subimos 1.
P: Graficamos \(y = -2x + 11\): ordenada \((0;\ 11)\), avanzamos 1 y bajamos 2. Las rectas se cortan en \((4;\ 3)\) ✓
G: x -2..7 y -2..12 | 5:pt 0,-1 (0; -1) | 5:mv 0,-1,1,1 | 5:fn 1,-1 | 6:pt 0,11 (0; 11) | 6:mv 0,11,1,-2 | 6:fn -2,11 #2e8b57 | 6:pt 4,3 (4; 3)
A: \(S = (4;\ 3)\). Es un sistema compatible determinado: las rectas se cortan en un punto.
E: b. Método de sustitución
P: Despejamos \(y\) de la primera ecuación: \(y = \frac{6x + 2}{2} \Rightarrow y = 3x + 1\)
P: Sustituimos en la segunda: \(2\,(3x + 1) + 2x = 18\)
P: Aplicamos la propiedad distributiva y resolvemos: \(6x + 2 + 2x = 18 \Rightarrow 8x = 16 \Rightarrow x = 2\)
P: Reemplazamos \(x = 2\): \(y = 3\cdot 2 + 1 = 7\)
P: Para graficar, despejamos \(y\) también en la segunda: \(2y = 18 - 2x \Rightarrow y = -x + 9\). Graficamos \(y = 3x + 1\): ordenada \((0;\ 1)\), avanzamos 1 y subimos 3.
P: Graficamos \(y = -x + 9\): ordenada \((0;\ 9)\), avanzamos 1 y bajamos 1. Las rectas se cortan en \((2;\ 7)\) ✓
G: x -3..10 y -2..10 | 5:pt 0,1 (0; 1) | 5:mv 0,1,1,3 | 5:fn 3,1 | 6:pt 0,9 (0; 9) | 6:mv 0,9,1,-1 | 6:fn -1,9 #2e8b57 | 6:pt 2,7 (2; 7)
A: \(S = (2;\ 7)\). Es un sistema compatible determinado.
## Función cuadrática (2,5 puntos)
V: videos/p/4/pend-4-m2-ej3.mp4 | 2 min y medio
T: Dada \(f(x) = x^2 + 4x - 5\), analizar y/o hallar lo pedido (para raíces y vértice se requiere procedimiento completo; en caso contrario, los ítems serán descalificados):
T: Dominio · Imagen · Raíces · Vértice · Eje de simetría · Ordenada al origen · Punto simétrico · Intervalo de crecimiento · Intervalo de decrecimiento · Forma canónica · Forma factorizada · Gráfico respetando TODOS los ítems anteriores
E: Raíces
P: Identificamos los coeficientes: \(a = 1\), \(b = 4\), \(c = -5\).
P: Usamos la fórmula resolvente: \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} = \frac{-4 \pm \sqrt{16 + 20}}{2} = \frac{-4 \pm \sqrt{36}}{2} = \frac{-4 \pm 6}{2}\)
P: \(x_1 = \frac{-4 + 6}{2} = 1\) y \(x_2 = \frac{-4 - 6}{2} = -5\)
A: \(x_1 = 1\) y \(x_2 = -5\)
E: Vértice
P: \(x_v = \frac{-b}{2a} = \frac{-4}{2} = -2\)
P: \(y_v = f(-2) = (-2)^2 + 4\cdot(-2) - 5 = 4 - 8 - 5 = -9\)
A: \(V = (-2;\ -9)\)
E: Dominio, imagen, eje y ordenada al origen
P: Dominio: \(\mathbb{R}\)
P: Como \(a = 1 > 0\), la parábola abre hacia arriba y el valor más bajo es \(y_v = -9\). Imagen: \([-9;\ +\infty)\)
P: Eje de simetría: la recta vertical que pasa por el vértice, \(x = -2\)
P: Ordenada al origen: \(f(0) = -5\), o sea el punto \((0;\ -5)\)
P: Punto simétrico: \((0;\ -5)\) está 2 lugares a la derecha del eje; su simétrico está 2 lugares a la izquierda, a la misma altura: \((-4;\ -5)\)
A: \(\text{Dom} = \mathbb{R}\) · \(\text{Im} = [-9;\ +\infty)\) · eje \(x = -2\) · ordenada \((0;\ -5)\) · punto simétrico \((-4;\ -5)\)
E: Crecimiento, decrecimiento y formas
P: Como abre hacia arriba, baja hasta el vértice y después sube. Decrece en \((-\infty;\ -2)\) y crece en \((-2;\ +\infty)\).
P: Forma canónica \(f(x) = a\,(x - x_v)^2 + y_v\): \(f(x) = (x + 2)^2 - 9\)
P: Forma factorizada \(f(x) = a\,(x - x_1)(x - x_2)\): \(f(x) = (x - 1)(x + 5)\)
A: Crece en \((-2;\ +\infty)\) · decrece en \((-\infty;\ -2)\) · \(f(x) = (x + 2)^2 - 9\) · \(f(x) = (x - 1)(x + 5)\)
E: Gráfico
P: Marcamos las raíces \((-5;\ 0)\) y \((1;\ 0)\).
P: Marcamos el vértice \((-2;\ -9)\).
P: Trazamos el eje de simetría \(x = -2\) (punteado).
P: Marcamos la ordenada al origen \((0;\ -5)\).
P: Marcamos el punto simétrico \((-4;\ -5)\).
P: Unimos todos los puntos con una curva suave: la parábola.
G: x -6..2 y -10..3 | 1:pt -5,0 (-5; 0) | 1:pt 1,0 (1; 0) | 2:pt -2,-9 V(-2; -9) | 3:vl -2 eje x = -2 | 4:pt 0,-5 (0; -5) | 5:sg 0,-5,-4,-5 | 5:pt -4,-5 (-4; -5) | 6:fn 1,4,-5
A: Parábola que abre hacia arriba, con vértice \((-2;\ -9)\), raíces \(-5\) y 1 y ordenada al origen \(-5\).
## Ecuaciones de segundo grado (1,5 puntos)
V: videos/p/4/pend-4-m2-ej4.mp4 | 2 min
T: Resolver la siguiente ecuación y verificar las soluciones obtenidas: \(\sqrt{-3\cdot(x - 2)^2 + 4x^2 - 8x + 16} = 4\)
E:
P: Elevamos ambos miembros al cuadrado para sacar la raíz: \(-3\cdot(x - 2)^2 + 4x^2 - 8x + 16 = 16\)
P: Desarrollamos el cuadrado del binomio: \((x - 2)^2 = x^2 - 4x + 4\)
P: Aplicamos la propiedad distributiva: \(-3x^2 + 12x - 12 + 4x^2 - 8x + 16 = 16\)
P: Agrupamos los términos semejantes: \(x^2 + 4x + 4 = 16 \Rightarrow x^2 + 4x - 12 = 0\)
P: Fórmula resolvente con \(a = 1\), \(b = 4\), \(c = -12\): \(x = \frac{-4 \pm \sqrt{16 + 48}}{2} = \frac{-4 \pm 8}{2}\)
P: \(x_1 = 2\) y \(x_2 = -6\). (Otra forma: \(x^2 + 4x + 4 = (x + 2)^2 = 16\), entonces \(x + 2 = 4\) o \(x + 2 = -4\).)
A: \(x_1 = 2\) y \(x_2 = -6\)
E: Verificación
P: Para \(x = 2\): \(-3\cdot 0^2 + 4\cdot 4 - 8\cdot 2 + 16 = 0 + 16 - 16 + 16 = 16\) y \(\sqrt{16} = 4\) ✓
P: Para \(x = -6\): \(-3\cdot(-8)^2 + 4\cdot 36 - 8\cdot(-6) + 16 = -192 + 144 + 48 + 16 = 16\) y \(\sqrt{16} = 4\) ✓
A: Las dos soluciones verifican: \(S = \{2;\ -6\}\)
## Números irracionales (2 puntos)
V: videos/p/4/pend-4-m2-ej5.mp4 | 2 min
T: Resolver hasta su mínima expresión: \((\sqrt{10} + \sqrt{2})^2 - \frac{\sqrt{45}\cdot\sqrt{20}}{\sqrt[3]{8}} + \frac{8\sqrt{5}}{\sqrt{10} - \sqrt{2}} =\)
E:
P: Separamos en términos y resolvemos cada uno por separado.
P: (i) Cuadrado de un binomio: \((\sqrt{10} + \sqrt{2})^2 = (\sqrt{10})^2 + 2\cdot\sqrt{10}\cdot\sqrt{2} + (\sqrt{2})^2 = 10 + 2\sqrt{20} + 2 = 12 + 2\sqrt{20}\)
P: Simplificamos: \(\sqrt{20} = \sqrt{4\cdot 5} = 2\sqrt{5}\), entonces \(12 + 2\cdot 2\sqrt{5} = 12 + 4\sqrt{5}\)
P: (ii) \(\sqrt{45}\cdot\sqrt{20} = \sqrt{900} = 30\) y \(\sqrt[3]{8} = 2\) (porque \(2^3 = 8\)). Entonces \(\frac{30}{2} = 15\)
P: (iii) Racionalizamos multiplicando por el conjugado: \(\frac{8\sqrt{5}}{\sqrt{10} - \sqrt{2}}\cdot\frac{\sqrt{10} + \sqrt{2}}{\sqrt{10} + \sqrt{2}} = \frac{8\sqrt{5}\,(\sqrt{10} + \sqrt{2})}{10 - 2} = \sqrt{5}\,(\sqrt{10} + \sqrt{2})\)
P: Distributiva y simplificación: \(\sqrt{50} + \sqrt{10} = 5\sqrt{2} + \sqrt{10}\) (porque \(\sqrt{50} = \sqrt{25\cdot 2} = 5\sqrt{2}\))
P: Juntamos todo: \(12 + 4\sqrt{5} - 15 + 5\sqrt{2} + \sqrt{10} = -3 + 4\sqrt{5} + 5\sqrt{2} + \sqrt{10}\)
A: \(-3 + 4\sqrt{5} + 5\sqrt{2} + \sqrt{10}\)

# r3 | 4 | Modelo 3 (2024) | pdf/4-anio-2024-modelo-3.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen). Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Función lineal
T: Hallar la ecuación de la recta solicitada en cada caso:
T: **a.** Recta que pasa por los puntos \((-1;\ -4)\) y \((2;\ 5)\).
T: **b.** Recta paralela a la recta del ítem a) que pasa por el punto \((1;\ 5)\).
T: **c.** Hallar analíticamente las raíces de ambas funciones y graficar ambas rectas en un mismo sistema de ejes.
E: a. Recta que pasa por \((-1;\ -4)\) y \((2;\ 5)\)
P: Calculamos la pendiente: \(m = \frac{5 - (-4)}{2 - (-1)} = \frac{9}{3} = 3\)
P: Reemplazamos uno de los puntos, por ejemplo \((2;\ 5)\), en \(y = 3x + b\): \(5 = 3\cdot 2 + b \Rightarrow 5 = 6 + b \Rightarrow b = -1\)
A: \(y = 3x - 1\)
E: b. Recta paralela que pasa por \((1;\ 5)\)
P: Las rectas paralelas tienen la **misma pendiente**: \(m = 3\).
P: Reemplazamos \((1;\ 5)\) en \(y = 3x + b\): \(5 = 3\cdot 1 + b \Rightarrow 5 = 3 + b \Rightarrow b = 2\)
A: \(y = 3x + 2\)
E: c. Raíces y gráfico
P: Raíz de la recta a): \(3x - 1 = 0 \Rightarrow 3x = 1 \Rightarrow x = \frac{1}{3}\)
P: Raíz de la recta b): \(3x + 2 = 0 \Rightarrow 3x = -2 \Rightarrow x = -\frac{2}{3}\)
P: Recta a): marcamos la ordenada al origen \((0;\ -1)\); con la pendiente 3 avanzamos 1 y subimos 3. Trazamos la recta: corta al eje \(x\) en \(\frac{1}{3}\).
P: Recta b): marcamos \((0;\ 2)\); avanzamos 1 y subimos 3. Trazamos la recta: corta al eje \(x\) en \(-\frac{2}{3}\). Las dos rectas son paralelas: nunca se cortan.
G: x -3..3 y -5..6 | 3:pt 0,-1 (0; -1) | 3:mv 0,-1,1,3 | 3:fn 3,-1 | 3:pt 1/3,0 | 4:pt 0,2 (0; 2) | 4:mv 0,2,1,3 | 4:fn 3,2 #2e8b57 | 4:pt -2/3,0
A: Raíces: \(x = \frac{1}{3}\) (recta a) y \(x = -\frac{2}{3}\) (recta b). Las rectas son paralelas.
## Sistemas de ecuaciones
T: Resolver los siguientes sistemas con el método solicitado en cada caso. Luego graficar.
T: **a.** Método de igualación: \(\begin{cases} 2y = 4x - 2 \\ 3y + 3x = 15 \end{cases}\)
T: **b.** Método de sustitución: \(\begin{cases} 2y = 6x - 4 \\ 2y + 4x = 26 \end{cases}\)
E: a. Método de igualación
P: Despejamos \(y\) en la primera ecuación: \(y = \frac{4x - 2}{2} \Rightarrow y = 2x - 1\)
P: Despejamos \(y\) en la segunda: \(3y = 15 - 3x \Rightarrow y = 5 - x\)
P: Igualamos: \(2x - 1 = 5 - x \Rightarrow 2x + x = 5 + 1 \Rightarrow 3x = 6 \Rightarrow x = 2\)
P: Reemplazamos \(x = 2\) en \(y = 2x - 1\): \(y = 2\cdot 2 - 1 = 3\)
P: Graficamos \(y = 2x - 1\): ordenada \((0;\ -1)\), avanzamos 1 y subimos 2.
P: Graficamos \(y = -x + 5\): ordenada \((0;\ 5)\), avanzamos 1 y bajamos 1. Las rectas se cortan en \((2;\ 3)\) ✓
G: x -2..6 y -3..7 | 5:pt 0,-1 (0; -1) | 5:mv 0,-1,1,2 | 5:fn 2,-1 | 6:pt 0,5 (0; 5) | 6:mv 0,5,1,-1 | 6:fn -1,5 #2e8b57 | 6:pt 2,3 (2; 3)
A: \(S = (2;\ 3)\). Es un sistema compatible determinado: las rectas se cortan en un punto.
E: b. Método de sustitución
P: Despejamos \(y\) de la primera ecuación: \(y = \frac{6x - 4}{2} \Rightarrow y = 3x - 2\)
P: Sustituimos en la segunda: \(2\,(3x - 2) + 4x = 26\)
P: Aplicamos la propiedad distributiva y resolvemos: \(6x - 4 + 4x = 26 \Rightarrow 10x = 30 \Rightarrow x = 3\)
P: Reemplazamos \(x = 3\): \(y = 3\cdot 3 - 2 = 7\)
P: Para graficar, despejamos \(y\) también en la segunda: \(2y = 26 - 4x \Rightarrow y = -2x + 13\). Graficamos \(y = 3x - 2\): ordenada \((0;\ -2)\), avanzamos 1 y subimos 3.
P: Graficamos \(y = -2x + 13\): ordenada \((0;\ 13)\), avanzamos 1 y bajamos 2. Las rectas se cortan en \((3;\ 7)\) ✓
G: x -2..8 y -3..14 | 5:pt 0,-2 (0; -2) | 5:mv 0,-2,1,3 | 5:fn 3,-2 | 6:pt 0,13 (0; 13) | 6:mv 0,13,1,-2 | 6:fn -2,13 #2e8b57 | 6:pt 3,7 (3; 7)
A: \(S = (3;\ 7)\). Es un sistema compatible determinado.
## Función cuadrática
T: Dada \(f(x) = x^2 - 6x + 8\), analizar y/o hallar lo pedido (para raíces y vértice se requiere procedimiento completo; en caso contrario, los ítems serán descalificados):
T: Dominio · Imagen · Raíces · Vértice · Eje de simetría · Ordenada al origen · Punto simétrico · Intervalo de crecimiento · Intervalo de decrecimiento · Forma canónica · Forma factorizada · Gráfico respetando TODOS los ítems anteriores
E: Raíces
P: Identificamos los coeficientes: \(a = 1\), \(b = -6\), \(c = 8\).
P: Usamos la fórmula resolvente: \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} = \frac{6 \pm \sqrt{36 - 32}}{2} = \frac{6 \pm \sqrt{4}}{2} = \frac{6 \pm 2}{2}\)
P: \(x_1 = \frac{6 + 2}{2} = 4\) y \(x_2 = \frac{6 - 2}{2} = 2\)
A: \(x_1 = 4\) y \(x_2 = 2\)
E: Vértice
P: \(x_v = \frac{-b}{2a} = \frac{6}{2} = 3\)
P: \(y_v = f(3) = 3^2 - 6\cdot 3 + 8 = 9 - 18 + 8 = -1\)
A: \(V = (3;\ -1)\)
E: Dominio, imagen, eje y ordenada al origen
P: Dominio: \(\mathbb{R}\)
P: Como \(a = 1 > 0\), la parábola abre hacia arriba y el valor más bajo es \(y_v = -1\). Imagen: \([-1;\ +\infty)\)
P: Eje de simetría: la recta vertical que pasa por el vértice, \(x = 3\)
P: Ordenada al origen: \(f(0) = 8\), o sea el punto \((0;\ 8)\)
P: Punto simétrico: \((0;\ 8)\) está 3 lugares a la izquierda del eje; su simétrico está 3 lugares a la derecha, a la misma altura: \((6;\ 8)\)
A: \(\text{Dom} = \mathbb{R}\) · \(\text{Im} = [-1;\ +\infty)\) · eje \(x = 3\) · ordenada \((0;\ 8)\) · punto simétrico \((6;\ 8)\)
E: Crecimiento, decrecimiento y formas
P: Como abre hacia arriba, baja hasta el vértice y después sube. Decrece en \((-\infty;\ 3)\) y crece en \((3;\ +\infty)\).
P: Forma canónica \(f(x) = a\,(x - x_v)^2 + y_v\): \(f(x) = (x - 3)^2 - 1\)
P: Forma factorizada \(f(x) = a\,(x - x_1)(x - x_2)\): \(f(x) = (x - 4)(x - 2)\)
A: Crece en \((3;\ +\infty)\) · decrece en \((-\infty;\ 3)\) · \(f(x) = (x - 3)^2 - 1\) · \(f(x) = (x - 4)(x - 2)\)
E: Gráfico
P: Marcamos las raíces \((2;\ 0)\) y \((4;\ 0)\).
P: Marcamos el vértice \((3;\ -1)\).
P: Trazamos el eje de simetría \(x = 3\) (punteado).
P: Marcamos la ordenada al origen \((0;\ 8)\).
P: Marcamos el punto simétrico \((6;\ 8)\).
P: Unimos todos los puntos con una curva suave: la parábola.
G: x -1..7 y -2..9 | 1:pt 2,0 (2; 0) | 1:pt 4,0 (4; 0) | 2:pt 3,-1 V(3; -1) | 3:vl 3 eje x = 3 | 4:pt 0,8 (0; 8) | 5:sg 0,8,6,8 | 5:pt 6,8 (6; 8) | 6:fn 1,-6,8
A: Parábola que abre hacia arriba, con vértice \((3;\ -1)\), raíces 2 y 4 y ordenada al origen 8.
## Ecuaciones de segundo grado
T: Resolver la siguiente ecuación y verificar las soluciones obtenidas: \(\sqrt{-2\cdot(x - 1)^2 + 3x^2 - 2x + 3} = 4\)
E:
P: Elevamos ambos miembros al cuadrado para sacar la raíz: \(-2\cdot(x - 1)^2 + 3x^2 - 2x + 3 = 16\)
P: Desarrollamos el cuadrado del binomio: \((x - 1)^2 = x^2 - 2x + 1\)
P: Aplicamos la propiedad distributiva: \(-2x^2 + 4x - 2 + 3x^2 - 2x + 3 = 16\)
P: Agrupamos los términos semejantes: \(x^2 + 2x + 1 = 16 \Rightarrow x^2 + 2x - 15 = 0\)
P: Fórmula resolvente con \(a = 1\), \(b = 2\), \(c = -15\): \(x = \frac{-2 \pm \sqrt{4 + 60}}{2} = \frac{-2 \pm 8}{2}\)
P: \(x_1 = 3\) y \(x_2 = -5\). (Otra forma: \(x^2 + 2x + 1 = (x + 1)^2 = 16\), entonces \(x + 1 = 4\) o \(x + 1 = -4\).)
A: \(x_1 = 3\) y \(x_2 = -5\)
E: Verificación
P: Para \(x = 3\): \(-2\cdot 2^2 + 3\cdot 9 - 2\cdot 3 + 3 = -8 + 27 - 6 + 3 = 16\) y \(\sqrt{16} = 4\) ✓
P: Para \(x = -5\): \(-2\cdot(-6)^2 + 3\cdot 25 - 2\cdot(-5) + 3 = -72 + 75 + 10 + 3 = 16\) y \(\sqrt{16} = 4\) ✓
A: Las dos soluciones verifican: \(S = \{3;\ -5\}\)
## Números irracionales
T: Resolver hasta su mínima expresión: \((\sqrt{7} - \sqrt{2})^2 + \frac{\sqrt{18}\cdot\sqrt{32}}{\sqrt[4]{16}} - \frac{5\sqrt{14}}{\sqrt{7} + \sqrt{2}} =\)
E:
P: Separamos en términos y resolvemos cada uno por separado.
P: (i) Cuadrado de un binomio: \((\sqrt{7} - \sqrt{2})^2 = (\sqrt{7})^2 - 2\cdot\sqrt{7}\cdot\sqrt{2} + (\sqrt{2})^2 = 7 - 2\sqrt{14} + 2 = 9 - 2\sqrt{14}\)
P: (ii) \(\sqrt{18}\cdot\sqrt{32} = \sqrt{576} = 24\) y \(\sqrt[4]{16} = 2\) (porque \(2^4 = 16\)). Entonces \(\frac{24}{2} = 12\)
P: (iii) Racionalizamos multiplicando por el conjugado: \(\frac{5\sqrt{14}}{\sqrt{7} + \sqrt{2}}\cdot\frac{\sqrt{7} - \sqrt{2}}{\sqrt{7} - \sqrt{2}} = \frac{5\sqrt{14}\,(\sqrt{7} - \sqrt{2})}{7 - 2} = \sqrt{14}\,(\sqrt{7} - \sqrt{2})\)
P: Distributiva y simplificación: \(\sqrt{98} - \sqrt{28} = 7\sqrt{2} - 2\sqrt{7}\) (porque \(\sqrt{98} = \sqrt{49\cdot 2} = 7\sqrt{2}\) y \(\sqrt{28} = \sqrt{4\cdot 7} = 2\sqrt{7}\))
P: Juntamos todo: \(9 - 2\sqrt{14} + 12 - (7\sqrt{2} - 2\sqrt{7}) = 21 - 2\sqrt{14} - 7\sqrt{2} + 2\sqrt{7}\)
A: \(21 - 2\sqrt{14} - 7\sqrt{2} + 2\sqrt{7}\)

# r4 | 4 | Modelo 4 (2024) | pdf/4-anio-2024-modelo-4.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen). Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Función lineal
T: Hallar la ecuación de la recta solicitada en cada caso:
T: **a.** Recta que pasa por los puntos \((-3;\ 2)\) y \((1;\ -6)\).
T: **b.** Recta paralela a la recta del ítem a) que pasa por el punto \((2;\ -1)\).
T: **c.** Hallar analíticamente las raíces de ambas funciones y graficar ambas rectas en un mismo sistema de ejes.
E: a. Recta que pasa por \((-3;\ 2)\) y \((1;\ -6)\)
P: Calculamos la pendiente: \(m = \frac{-6 - 2}{1 - (-3)} = \frac{-8}{4} = -2\)
P: Reemplazamos \((1;\ -6)\) en \(y = -2x + b\): \(-6 = -2\cdot 1 + b \Rightarrow -6 = -2 + b \Rightarrow b = -4\)
A: \(y = -2x - 4\)
E: b. Recta paralela que pasa por \((2;\ -1)\)
P: Las rectas paralelas tienen la **misma pendiente**: \(m = -2\).
P: Reemplazamos \((2;\ -1)\) en \(y = -2x + b\): \(-1 = -2\cdot 2 + b \Rightarrow -1 = -4 + b \Rightarrow b = 3\)
A: \(y = -2x + 3\)
E: c. Raíces y gráfico
P: Raíz de la recta a): \(-2x - 4 = 0 \Rightarrow -2x = 4 \Rightarrow x = -2\)
P: Raíz de la recta b): \(-2x + 3 = 0 \Rightarrow -2x = -3 \Rightarrow x = \frac{3}{2}\)
P: Recta a): marcamos la ordenada al origen \((0;\ -4)\); con la pendiente \(-2\) avanzamos 1 y bajamos 2. Trazamos la recta: corta al eje \(x\) en \(-2\).
P: Recta b): marcamos \((0;\ 3)\); avanzamos 1 y bajamos 2. Trazamos la recta: corta al eje \(x\) en \(\frac{3}{2}\). Las dos rectas son paralelas: nunca se cortan.
G: x -5..4 y -7..6 | 3:pt 0,-4 (0; -4) | 3:mv 0,-4,1,-2 | 3:fn -2,-4 | 3:pt -2,0 | 4:pt 0,3 (0; 3) | 4:mv 0,3,1,-2 | 4:fn -2,3 #2e8b57 | 4:pt 3/2,0
A: Raíces: \(x = -2\) (recta a) y \(x = \frac{3}{2}\) (recta b). Las rectas son paralelas.
## Sistemas de ecuaciones
T: Resolver los siguientes sistemas con el método solicitado en cada caso. Luego graficar.
T: **a.** Método de igualación: \(\begin{cases} 3y = 6x + 9 \\ 2y + 4x = -2 \end{cases}\)
T: **b.** Método de sustitución: \(\begin{cases} 2y = 8x - 6 \\ 3y + 6x = 27 \end{cases}\)
E: a. Método de igualación
P: Despejamos \(y\) en la primera ecuación: \(y = \frac{6x + 9}{3} \Rightarrow y = 2x + 3\)
P: Despejamos \(y\) en la segunda: \(2y = -2 - 4x \Rightarrow y = -1 - 2x\)
P: Igualamos: \(2x + 3 = -1 - 2x \Rightarrow 2x + 2x = -1 - 3 \Rightarrow 4x = -4 \Rightarrow x = -1\)
P: Reemplazamos \(x = -1\) en \(y = 2x + 3\): \(y = 2\cdot(-1) + 3 = 1\)
P: Graficamos \(y = 2x + 3\): ordenada \((0;\ 3)\), avanzamos 1 y subimos 2.
P: Graficamos \(y = -2x - 1\): ordenada \((0;\ -1)\), avanzamos 1 y bajamos 2. Las rectas se cortan en \((-1;\ 1)\) ✓
G: x -5..3 y -5..7 | 5:pt 0,3 (0; 3) | 5:mv 0,3,1,2 | 5:fn 2,3 | 6:pt 0,-1 (0; -1) | 6:mv 0,-1,1,-2 | 6:fn -2,-1 #2e8b57 | 6:pt -1,1 (-1; 1)
A: \(S = (-1;\ 1)\). Es un sistema compatible determinado: las rectas se cortan en un punto.
E: b. Método de sustitución
P: Despejamos \(y\) de la primera ecuación: \(y = \frac{8x - 6}{2} \Rightarrow y = 4x - 3\)
P: Sustituimos en la segunda: \(3\,(4x - 3) + 6x = 27\)
P: Aplicamos la propiedad distributiva y resolvemos: \(12x - 9 + 6x = 27 \Rightarrow 18x = 36 \Rightarrow x = 2\)
P: Reemplazamos \(x = 2\): \(y = 4\cdot 2 - 3 = 5\)
P: Para graficar, despejamos \(y\) también en la segunda: \(3y = 27 - 6x \Rightarrow y = -2x + 9\). Graficamos \(y = 4x - 3\): ordenada \((0;\ -3)\), avanzamos 1 y subimos 4.
P: Graficamos \(y = -2x + 9\): ordenada \((0;\ 9)\), avanzamos 1 y bajamos 2. Las rectas se cortan en \((2;\ 5)\) ✓
G: x -2..6 y -4..10 | 5:pt 0,-3 (0; -3) | 5:mv 0,-3,1,4 | 5:fn 4,-3 | 6:pt 0,9 (0; 9) | 6:mv 0,9,1,-2 | 6:fn -2,9 #2e8b57 | 6:pt 2,5 (2; 5)
A: \(S = (2;\ 5)\). Es un sistema compatible determinado.
## Función cuadrática
T: Dada \(f(x) = x^2 + 2x - 8\), analizar y/o hallar lo pedido (para raíces y vértice se requiere procedimiento completo; en caso contrario, los ítems serán descalificados):
T: Dominio · Imagen · Raíces · Vértice · Eje de simetría · Ordenada al origen · Punto simétrico · Intervalo de crecimiento · Intervalo de decrecimiento · Forma canónica · Forma factorizada · Gráfico respetando TODOS los ítems anteriores
E: Raíces
P: Identificamos los coeficientes: \(a = 1\), \(b = 2\), \(c = -8\).
P: Usamos la fórmula resolvente: \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} = \frac{-2 \pm \sqrt{4 + 32}}{2} = \frac{-2 \pm \sqrt{36}}{2} = \frac{-2 \pm 6}{2}\)
P: \(x_1 = \frac{-2 + 6}{2} = 2\) y \(x_2 = \frac{-2 - 6}{2} = -4\)
A: \(x_1 = 2\) y \(x_2 = -4\)
E: Vértice
P: \(x_v = \frac{-b}{2a} = \frac{-2}{2} = -1\)
P: \(y_v = f(-1) = (-1)^2 + 2\cdot(-1) - 8 = 1 - 2 - 8 = -9\)
A: \(V = (-1;\ -9)\)
E: Dominio, imagen, eje y ordenada al origen
P: Dominio: \(\mathbb{R}\)
P: Como \(a = 1 > 0\), la parábola abre hacia arriba y el valor más bajo es \(y_v = -9\). Imagen: \([-9;\ +\infty)\)
P: Eje de simetría: la recta vertical que pasa por el vértice, \(x = -1\)
P: Ordenada al origen: \(f(0) = -8\), o sea el punto \((0;\ -8)\)
P: Punto simétrico: \((0;\ -8)\) está 1 lugar a la derecha del eje; su simétrico está 1 lugar a la izquierda, a la misma altura: \((-2;\ -8)\)
A: \(\text{Dom} = \mathbb{R}\) · \(\text{Im} = [-9;\ +\infty)\) · eje \(x = -1\) · ordenada \((0;\ -8)\) · punto simétrico \((-2;\ -8)\)
E: Crecimiento, decrecimiento y formas
P: Como abre hacia arriba, baja hasta el vértice y después sube. Decrece en \((-\infty;\ -1)\) y crece en \((-1;\ +\infty)\).
P: Forma canónica \(f(x) = a\,(x - x_v)^2 + y_v\): \(f(x) = (x + 1)^2 - 9\)
P: Forma factorizada \(f(x) = a\,(x - x_1)(x - x_2)\): \(f(x) = (x - 2)(x + 4)\)
A: Crece en \((-1;\ +\infty)\) · decrece en \((-\infty;\ -1)\) · \(f(x) = (x + 1)^2 - 9\) · \(f(x) = (x - 2)(x + 4)\)
E: Gráfico
P: Marcamos las raíces \((-4;\ 0)\) y \((2;\ 0)\).
P: Marcamos el vértice \((-1;\ -9)\).
P: Trazamos el eje de simetría \(x = -1\) (punteado).
P: Marcamos la ordenada al origen \((0;\ -8)\).
P: Marcamos el punto simétrico \((-2;\ -8)\).
P: Unimos todos los puntos con una curva suave: la parábola.
G: x -6..4 y -10..3 | 1:pt -4,0 (-4; 0) | 1:pt 2,0 (2; 0) | 2:pt -1,-9 V(-1; -9) | 3:vl -1 eje x = -1 | 4:pt 0,-8 (0; -8) | 5:sg 0,-8,-2,-8 | 5:pt -2,-8 (-2; -8) | 6:fn 1,2,-8
A: Parábola que abre hacia arriba, con vértice \((-1;\ -9)\), raíces \(-4\) y 2 y ordenada al origen \(-8\).
## Ecuaciones de segundo grado
T: Resolver la siguiente ecuación y verificar las soluciones obtenidas: \(\sqrt{-4\cdot(x + 2)^2 + 5x^2 + 20x + 20} = 6\)
E:
P: Elevamos ambos miembros al cuadrado para sacar la raíz: \(-4\cdot(x + 2)^2 + 5x^2 + 20x + 20 = 36\)
P: Desarrollamos el cuadrado del binomio: \((x + 2)^2 = x^2 + 4x + 4\)
P: Aplicamos la propiedad distributiva: \(-4x^2 - 16x - 16 + 5x^2 + 20x + 20 = 36\)
P: Agrupamos los términos semejantes: \(x^2 + 4x + 4 = 36 \Rightarrow x^2 + 4x - 32 = 0\)
P: Fórmula resolvente con \(a = 1\), \(b = 4\), \(c = -32\): \(x = \frac{-4 \pm \sqrt{16 + 128}}{2} = \frac{-4 \pm 12}{2}\)
P: \(x_1 = 4\) y \(x_2 = -8\). (Otra forma: \(x^2 + 4x + 4 = (x + 2)^2 = 36\), entonces \(x + 2 = 6\) o \(x + 2 = -6\).)
A: \(x_1 = 4\) y \(x_2 = -8\)
E: Verificación
P: Para \(x = 4\): \(-4\cdot 6^2 + 5\cdot 16 + 20\cdot 4 + 20 = -144 + 80 + 80 + 20 = 36\) y \(\sqrt{36} = 6\) ✓
P: Para \(x = -8\): \(-4\cdot(-6)^2 + 5\cdot 64 + 20\cdot(-8) + 20 = -144 + 320 - 160 + 20 = 36\) y \(\sqrt{36} = 6\) ✓
A: Las dos soluciones verifican: \(S = \{4;\ -8\}\)
## Números irracionales
T: Resolver hasta su mínima expresión: \((\sqrt{6} + \sqrt{2})^2 - \frac{\sqrt{20}\cdot\sqrt{45}}{\sqrt[3]{27}} + \frac{8\sqrt{3}}{\sqrt{6} - \sqrt{2}} =\)
E:
P: Separamos en términos y resolvemos cada uno por separado.
P: (i) Cuadrado de un binomio: \((\sqrt{6} + \sqrt{2})^2 = (\sqrt{6})^2 + 2\cdot\sqrt{6}\cdot\sqrt{2} + (\sqrt{2})^2 = 6 + 2\sqrt{12} + 2 = 8 + 2\sqrt{12}\)
P: Simplificamos: \(\sqrt{12} = \sqrt{4\cdot 3} = 2\sqrt{3}\), entonces \(8 + 2\cdot 2\sqrt{3} = 8 + 4\sqrt{3}\)
P: (ii) \(\sqrt{20}\cdot\sqrt{45} = \sqrt{900} = 30\) y \(\sqrt[3]{27} = 3\) (porque \(3^3 = 27\)). Entonces \(\frac{30}{3} = 10\)
P: (iii) Racionalizamos multiplicando por el conjugado: \(\frac{8\sqrt{3}}{\sqrt{6} - \sqrt{2}}\cdot\frac{\sqrt{6} + \sqrt{2}}{\sqrt{6} + \sqrt{2}} = \frac{8\sqrt{3}\,(\sqrt{6} + \sqrt{2})}{6 - 2} = 2\sqrt{3}\,(\sqrt{6} + \sqrt{2})\)
P: Distributiva y simplificación: \(2\sqrt{18} + 2\sqrt{6} = 6\sqrt{2} + 2\sqrt{6}\) (porque \(\sqrt{18} = \sqrt{9\cdot 2} = 3\sqrt{2}\))
P: Juntamos todo: \(8 + 4\sqrt{3} - 10 + 6\sqrt{2} + 2\sqrt{6} = -2 + 4\sqrt{3} + 6\sqrt{2} + 2\sqrt{6}\)
A: \(-2 + 4\sqrt{3} + 6\sqrt{2} + 2\sqrt{6}\)

# s1 | 5 | Modelo 1 (2025) | pdf/5-anio-2025-modelo-1.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen) y con los ejercicios **1 (Función cuadrática) y 4 (Función polinómica) aprobados**: sin alguno de esos dos, el examen no se aprueba aunque el puntaje supere el 70 %. Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Función cuadrática · obligatorio (3 puntos)
V: videos/p/5/pend-5-m1-ej1.mp4 | 2 min
T: Dada \(f(x) = x^2 - 6x + 5\), analizar y/o hallar lo pedido (para raíces y vértice se requiere procedimiento completo; en caso contrario, los ítems serán descalificados):
T: Dominio · Imagen · Raíces · Vértice · Eje de simetría · Ordenada al origen · Punto simétrico · Intervalo de crecimiento · Intervalo de decrecimiento · Forma canónica · Forma factorizada · Gráfico respetando TODOS los ítems anteriores
E: Raíces
P: Identificamos los coeficientes: \(a = 1\), \(b = -6\), \(c = 5\).
P: Usamos la fórmula resolvente: \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} = \frac{6 \pm \sqrt{36 - 20}}{2} = \frac{6 \pm \sqrt{16}}{2} = \frac{6 \pm 4}{2}\)
P: \(x_1 = \frac{6 + 4}{2} = 5\) y \(x_2 = \frac{6 - 4}{2} = 1\)
A: \(x_1 = 5\) y \(x_2 = 1\)
E: Vértice
P: \(x_v = \frac{-b}{2a} = \frac{6}{2} = 3\)
P: \(y_v = f(3) = 3^2 - 6\cdot 3 + 5 = 9 - 18 + 5 = -4\)
A: \(V = (3;\ -4)\)
E: Dominio, imagen, eje y ordenada al origen
P: Dominio: \(\mathbb{R}\)
P: Como \(a = 1 > 0\), la parábola abre hacia arriba y el valor más bajo es \(y_v = -4\). Imagen: \([-4;\ +\infty)\)
P: Eje de simetría: la recta vertical que pasa por el vértice, \(x = 3\)
P: Ordenada al origen: \(f(0) = 5\), o sea el punto \((0;\ 5)\)
P: Punto simétrico: \((0;\ 5)\) está 3 lugares a la izquierda del eje; su simétrico está 3 lugares a la derecha, a la misma altura: \((6;\ 5)\)
A: \(\text{Dom} = \mathbb{R}\) · \(\text{Im} = [-4;\ +\infty)\) · eje \(x = 3\) · ordenada \((0;\ 5)\) · punto simétrico \((6;\ 5)\)
E: Crecimiento, decrecimiento y formas
P: Como abre hacia arriba, baja hasta el vértice y después sube. Decrece en \((-\infty;\ 3)\) y crece en \((3;\ +\infty)\).
P: Forma canónica \(f(x) = a\,(x - x_v)^2 + y_v\): \(f(x) = (x - 3)^2 - 4\)
P: Forma factorizada \(f(x) = a\,(x - x_1)(x - x_2)\): \(f(x) = (x - 1)(x - 5)\)
A: Crece en \((3;\ +\infty)\) · decrece en \((-\infty;\ 3)\) · \(f(x) = (x - 3)^2 - 4\) · \(f(x) = (x - 1)(x - 5)\)
E: Gráfico
P: Marcamos las raíces \((1;\ 0)\) y \((5;\ 0)\).
P: Marcamos el vértice \((3;\ -4)\).
P: Trazamos el eje de simetría \(x = 3\) (punteado).
P: Marcamos la ordenada al origen \((0;\ 5)\).
P: Marcamos el punto simétrico \((6;\ 5)\).
P: Unimos todos los puntos con una curva suave: la parábola.
G: x -1..7 y -5..7 | 1:pt 1,0 (1; 0) | 1:pt 5,0 (5; 0) | 2:pt 3,-4 V(3; -4) | 3:vl 3 eje x = 3 | 4:pt 0,5 (0; 5) | 5:sg 0,5,6,5 | 5:pt 6,5 (6; 5) | 6:fn 1,-6,5
A: Parábola que abre hacia arriba, con vértice \((3;\ -4)\), raíces 1 y 5 y ordenada al origen 5.
## Ecuaciones de segundo grado (2 puntos)
V: videos/p/5/pend-5-m1-ej2.mp4 | 1 min y medio
T: Resolver:
T: **a.** \(-3\cdot(x - 2)^2 + 27 = 0\)
T: **b.** \(5\cdot(4x^2 - 9) = 0\)
E: a.
P: Pasamos el 27 restando: \(-3\cdot(x - 2)^2 = -27\)
P: Pasamos el \(-3\) dividiendo: \((x - 2)^2 = \frac{-27}{-3} = 9\)
P: Sacamos raíz cuadrada. Como el exponente es par, hay dos posibilidades: \(x - 2 = 3\) o \(x - 2 = -3\)
P: \(x = 3 + 2 = 5\) o \(x = -3 + 2 = -1\)
A: \(x_1 = 5\) y \(x_2 = -1\)
E: b.
P: Un producto es cero cuando alguno de los factores es cero. Como \(5 \neq 0\), tiene que ser \(4x^2 - 9 = 0\)
P: Despejamos: \(4x^2 = 9 \Rightarrow x^2 = \frac{9}{4}\)
P: Sacamos raíz cuadrada (dos posibilidades): \(x = \frac{3}{2}\) o \(x = -\frac{3}{2}\)
A: \(x_1 = \frac{3}{2}\) y \(x_2 = -\frac{3}{2}\)
## Regla de Ruffini (2 puntos)
V: videos/p/5/pend-5-m1-ej3.mp4 | 2 min y medio
T: Resolver utilizando la Regla de Ruffini. Verificar con el Teorema del resto.
T: **a.** \((3x^4 - 5x^3 + 2x - 4) : (x - 2) =\)
T: **b.** \((-x^5 + 2x^4 + 3x^2 - 1) : (x + 1) =\)
E: a.
P: Completamos el dividendo con los términos que faltan: \(3x^4 - 5x^3 + 0x^2 + 2x - 4\). Como dividimos por \(x - 2\), en Ruffini usamos el \(2\).
P: Bajamos el 3, multiplicamos por 2 y sumamos en cada columna: {ruf:3,-5,0,2,-4;2}
P: El último número es el resto y los demás son los coeficientes del cociente, que tiene un grado menos: \(C(x) = 3x^3 + x^2 + 2x + 6\) y \(R = 8\)
P: Teorema del resto: reemplazamos \(x = 2\) en el dividendo: \(P(2) = 3\cdot 16 - 5\cdot 8 + 2\cdot 2 - 4 = 48 - 40 + 4 - 4 = 8\) ✓
A: \(C(x) = 3x^3 + x^2 + 2x + 6\) · \(R = 8\)
E: b.
P: Completamos el dividendo: \(-x^5 + 2x^4 + 0x^3 + 3x^2 + 0x - 1\). Como dividimos por \(x + 1\), en Ruffini usamos el \(-1\).
P: {ruf:-1,2,0,3,0,-1;-1}
P: \(C(x) = -x^4 + 3x^3 - 3x^2 + 6x - 6\) y \(R = 5\)
P: Teorema del resto: \(P(-1) = -(-1)^5 + 2\cdot(-1)^4 + 3\cdot(-1)^2 - 1 = 1 + 2 + 3 - 1 = 5\) ✓
A: \(C(x) = -x^4 + 3x^3 - 3x^2 + 6x - 6\) · \(R = 5\)
## Función polinómica · obligatorio (3 puntos)
V: videos/p/5/pend-5-m1-ej4.mp4 | 3 min y medio
T: Factorizar las siguientes funciones y realizar el gráfico aproximado de cada una. Luego, analizar para cada una: raíces (con su orden de multiplicidad), ordenada al origen, conjuntos de positividad y negatividad, intervalos de crecimiento y de decrecimiento.
T: **a.** \(f(x) = x^3 - 3x - 2\)
T: **b.** \(g(x) = x^3 + 3x^2\)
E: a. \(f(x) = x^3 - 3x - 2\)
P: Buscamos una raíz entre los divisores de \(-2\): probamos con \(-1\) en Ruffini (completando con \(0x^2\)): {ruf:1,0,-3,-2;-1} Resto 0: \(-1\) es raíz. Cociente: \(x^2 - x - 2\)
P: Las raíces de \(x^2 - x - 2\) (con la resolvente) son \(2\) y \(-1\). Entonces \(f(x) = (x + 1)(x^2 - x - 2) = (x + 1)^2(x - 2)\)
P: Raíces: \(-1\) de orden 2 (**rebota**) y \(2\) de orden 1 (**atraviesa**). Ordenada al origen: \(f(0) = -2\), el punto \((0;\ -2)\)
P: Signos: a la derecha de 2 es positiva; entre \(-1\) y 2 es negativa; en \(-1\) rebota, así que a la izquierda sigue negativa. \(C^+ = (2;\ +\infty)\) y \(C^- = (-\infty;\ -1) \cup (-1;\ 2)\)
P: Extremos: en \(-1\) rebota desde arriba, así que \((-1;\ 0)\) es un máximo. Entre \(-1\) y 2 la curva baja y vuelve a subir; con una tabla de valores (\(f(0) = -2\), \(f(1) = -4\), \(f(2) = 0\)) vemos que el punto más bajo es \((1;\ -4)\): un mínimo.
P: Graficamos uniendo todo con una curva suave.
G: x -3..3 y -5..4 | 3:pt -1,0 (-1; 0) | 3:pt 2,0 (2; 0) | 3:pt 0,-2 (0; -2) | 5:pt 1,-4 mín (1; -4) | 6:fn 1,0,-3,-2
A: \(f(x) = (x + 1)^2(x - 2)\) · \(C^+ = (2;\ +\infty)\) · \(C^- = (-\infty;\ -1) \cup (-1;\ 2)\) · crece en \((-\infty;\ -1) \cup (1;\ +\infty)\) · decrece en \((-1;\ 1)\)
E: b. \(g(x) = x^3 + 3x^2\)
P: Sacamos factor común \(x^2\): \(g(x) = x^2(x + 3)\)
P: Raíces: \(0\) de orden 2 (**rebota**) y \(-3\) de orden 1 (**atraviesa**). Ordenada al origen: \(g(0) = 0\), el punto \((0;\ 0)\)
P: Signos: a la izquierda de \(-3\) es negativa; entre \(-3\) y 0 es positiva; en 0 rebota y sigue positiva. \(C^+ = (-3;\ 0) \cup (0;\ +\infty)\) y \(C^- = (-\infty;\ -3)\)
P: Extremos: en 0 rebota desde arriba hacia arriba, así que \((0;\ 0)\) es un mínimo. Entre \(-3\) y 0 la curva sube y vuelve a bajar; con una tabla de valores (\(g(-3) = 0\), \(g(-2) = 4\), \(g(-1) = 2\)) vemos que el punto más alto es \((-2;\ 4)\): un máximo.
P: Graficamos uniendo todo con una curva suave.
G: x -4..2 y -3..6 | 2:pt -3,0 (-3; 0) | 2:pt 0,0 (0; 0) | 4:pt -2,4 máx (-2; 4) | 5:fn 1,3,0,0
A: \(g(x) = x^2(x + 3)\) · \(C^+ = (-3;\ 0) \cup (0;\ +\infty)\) · \(C^- = (-\infty;\ -3)\) · crece en \((-\infty;\ -2) \cup (0;\ +\infty)\) · decrece en \((-2;\ 0)\)

# s2 | 5 | Modelo 2 (2025) | pdf/5-anio-2025-modelo-2.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen) y con los ejercicios **1 (Función cuadrática) y 4 (Función polinómica) aprobados**: sin alguno de esos dos, el examen no se aprueba aunque el puntaje supere el 70 %. Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Función cuadrática · obligatorio (3 puntos)
V: videos/p/5/pend-5-m2-ej1.mp4 | 2 min
T: Dada \(f(x) = x^2 + 8x + 7\), analizar y/o hallar lo pedido (para raíces y vértice se requiere procedimiento completo; en caso contrario, los ítems serán descalificados):
T: Dominio · Imagen · Raíces · Vértice · Eje de simetría · Ordenada al origen · Punto simétrico · Intervalo de crecimiento · Intervalo de decrecimiento · Forma canónica · Forma factorizada · Gráfico respetando TODOS los ítems anteriores
E: Raíces
P: Identificamos los coeficientes: \(a = 1\), \(b = 8\), \(c = 7\).
P: Usamos la fórmula resolvente: \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} = \frac{-8 \pm \sqrt{64 - 28}}{2} = \frac{-8 \pm \sqrt{36}}{2} = \frac{-8 \pm 6}{2}\)
P: \(x_1 = \frac{-8 + 6}{2} = -1\) y \(x_2 = \frac{-8 - 6}{2} = -7\)
A: \(x_1 = -1\) y \(x_2 = -7\)
E: Vértice
P: \(x_v = \frac{-b}{2a} = \frac{-8}{2} = -4\)
P: \(y_v = f(-4) = (-4)^2 + 8\cdot(-4) + 7 = 16 - 32 + 7 = -9\)
A: \(V = (-4;\ -9)\)
E: Dominio, imagen, eje y ordenada al origen
P: Dominio: \(\mathbb{R}\)
P: Como \(a = 1 > 0\), la parábola abre hacia arriba y el valor más bajo es \(y_v = -9\). Imagen: \([-9;\ +\infty)\)
P: Eje de simetría: la recta vertical que pasa por el vértice, \(x = -4\)
P: Ordenada al origen: \(f(0) = 7\), o sea el punto \((0;\ 7)\)
P: Punto simétrico: \((0;\ 7)\) está 4 lugares a la derecha del eje; su simétrico está 4 lugares a la izquierda, a la misma altura: \((-8;\ 7)\)
A: \(\text{Dom} = \mathbb{R}\) · \(\text{Im} = [-9;\ +\infty)\) · eje \(x = -4\) · ordenada \((0;\ 7)\) · punto simétrico \((-8;\ 7)\)
E: Crecimiento, decrecimiento y formas
P: Como abre hacia arriba, baja hasta el vértice y después sube. Decrece en \((-\infty;\ -4)\) y crece en \((-4;\ +\infty)\).
P: Forma canónica \(f(x) = a\,(x - x_v)^2 + y_v\): \(f(x) = (x + 4)^2 - 9\)
P: Forma factorizada \(f(x) = a\,(x - x_1)(x - x_2)\): \(f(x) = (x + 1)(x + 7)\)
A: Crece en \((-4;\ +\infty)\) · decrece en \((-\infty;\ -4)\) · \(f(x) = (x + 4)^2 - 9\) · \(f(x) = (x + 1)(x + 7)\)
E: Gráfico
P: Marcamos las raíces \((-7;\ 0)\) y \((-1;\ 0)\).
P: Marcamos el vértice \((-4;\ -9)\).
P: Trazamos el eje de simetría \(x = -4\) (punteado).
P: Marcamos la ordenada al origen \((0;\ 7)\).
P: Marcamos el punto simétrico \((-8;\ 7)\).
P: Unimos todos los puntos con una curva suave: la parábola.
G: x -9..1 y -10..9 | 1:pt -7,0 (-7; 0) | 1:pt -1,0 (-1; 0) | 2:pt -4,-9 V(-4; -9) | 3:vl -4 eje x = -4 | 4:pt 0,7 (0; 7) | 5:sg 0,7,-8,7 | 5:pt -8,7 (-8; 7) | 6:fn 1,8,7
A: Parábola que abre hacia arriba, con vértice \((-4;\ -9)\), raíces \(-7\) y \(-1\) y ordenada al origen 7.
## Ecuaciones de segundo grado (2 puntos)
V: videos/p/5/pend-5-m2-ej2.mp4 | 1 min y medio
T: Resolver:
T: **a.** \(-2\cdot(x + 1)^2 + 50 = 0\)
T: **b.** \(4\cdot(9x^2 - 4) = 0\)
E: a.
P: Pasamos el 50 restando: \(-2\cdot(x + 1)^2 = -50\)
P: Pasamos el \(-2\) dividiendo: \((x + 1)^2 = \frac{-50}{-2} = 25\)
P: Sacamos raíz cuadrada. Como el exponente es par, hay dos posibilidades: \(x + 1 = 5\) o \(x + 1 = -5\)
P: \(x = 5 - 1 = 4\) o \(x = -5 - 1 = -6\)
A: \(x_1 = 4\) y \(x_2 = -6\)
E: b.
P: Un producto es cero cuando alguno de los factores es cero. Como \(4 \neq 0\), tiene que ser \(9x^2 - 4 = 0\)
P: Despejamos: \(9x^2 = 4 \Rightarrow x^2 = \frac{4}{9}\)
P: Sacamos raíz cuadrada (dos posibilidades): \(x = \frac{2}{3}\) o \(x = -\frac{2}{3}\)
A: \(x_1 = \frac{2}{3}\) y \(x_2 = -\frac{2}{3}\)
## Regla de Ruffini (2 puntos)
V: videos/p/5/pend-5-m2-ej3.mp4 | 2 min
T: Resolver utilizando la Regla de Ruffini. Verificar con el Teorema del resto.
T: **a.** \((2x^4 + x^3 - 3x^2 + 5) : (x + 2) =\)
T: **b.** \((x^5 - 3x^3 + 2x - 6) : (x - 2) =\)
E: a.
P: Completamos el dividendo con los términos que faltan: \(2x^4 + x^3 - 3x^2 + 0x + 5\). Como dividimos por \(x + 2\), en Ruffini usamos el \(-2\).
P: Bajamos el 2, multiplicamos por \(-2\) y sumamos en cada columna: {ruf:2,1,-3,0,5;-2}
P: El último número es el resto y los demás son los coeficientes del cociente, que tiene un grado menos: \(C(x) = 2x^3 - 3x^2 + 3x - 6\) y \(R = 17\)
P: Teorema del resto: reemplazamos \(x = -2\) en el dividendo: \(P(-2) = 2\cdot 16 + (-8) - 3\cdot 4 + 5 = 32 - 8 - 12 + 5 = 17\) ✓
A: \(C(x) = 2x^3 - 3x^2 + 3x - 6\) · \(R = 17\)
E: b.
P: Completamos el dividendo: \(x^5 + 0x^4 - 3x^3 + 0x^2 + 2x - 6\). Como dividimos por \(x - 2\), en Ruffini usamos el \(2\).
P: {ruf:1,0,-3,0,2,-6;2}
P: \(C(x) = x^4 + 2x^3 + x^2 + 2x + 6\) y \(R = 6\)
P: Teorema del resto: \(P(2) = 2^5 - 3\cdot 2^3 + 2\cdot 2 - 6 = 32 - 24 + 4 - 6 = 6\) ✓
A: \(C(x) = x^4 + 2x^3 + x^2 + 2x + 6\) · \(R = 6\)
## Función polinómica · obligatorio (3 puntos)
V: videos/p/5/pend-5-m2-ej4.mp4 | 3 min
T: Factorizar las siguientes funciones y realizar el gráfico aproximado de cada una. Luego, analizar para cada una: raíces (con su orden de multiplicidad), ordenada al origen, conjuntos de positividad y negatividad, intervalos de crecimiento y de decrecimiento.
T: **a.** \(f(x) = x^3 + 3x^2 - 4\)
T: **b.** \(g(x) = x^3 - 6x^2 + 9x\)
E: a. \(f(x) = x^3 + 3x^2 - 4\)
P: Buscamos una raíz entre los divisores de \(-4\): probamos con \(1\) en Ruffini (completando con \(0x\)): {ruf:1,3,0,-4;1} Resto 0: \(1\) es raíz. Cociente: \(x^2 + 4x + 4\)
P: \(x^2 + 4x + 4 = (x + 2)^2\) (trinomio cuadrado perfecto). Entonces \(f(x) = (x - 1)(x + 2)^2\)
P: Raíces: \(-2\) de orden 2 (**rebota**) y \(1\) de orden 1 (**atraviesa**). Ordenada al origen: \(f(0) = -4\), el punto \((0;\ -4)\)
P: Signos: a la derecha de 1 es positiva; entre \(-2\) y 1 es negativa; en \(-2\) rebota, así que a la izquierda sigue negativa. \(C^+ = (1;\ +\infty)\) y \(C^- = (-\infty;\ -2) \cup (-2;\ 1)\)
P: Extremos: en \(-2\) rebota desde arriba, así que \((-2;\ 0)\) es un máximo. Entre \(-2\) y 1 la curva baja y vuelve a subir; con una tabla de valores (\(f(-1) = -2\), \(f(0) = -4\), \(f(1) = 0\)) vemos que el punto más bajo es \((0;\ -4)\): un mínimo.
P: Graficamos uniendo todo con una curva suave.
G: x -4..2 y -5..4 | 3:pt -2,0 (-2; 0) | 3:pt 1,0 (1; 0) | 3:pt 0,-4 mín (0; -4) | 6:fn 1,3,0,-4
A: \(f(x) = (x - 1)(x + 2)^2\) · \(C^+ = (1;\ +\infty)\) · \(C^- = (-\infty;\ -2) \cup (-2;\ 1)\) · crece en \((-\infty;\ -2) \cup (0;\ +\infty)\) · decrece en \((-2;\ 0)\)
E: b. \(g(x) = x^3 - 6x^2 + 9x\)
P: Sacamos factor común \(x\): \(g(x) = x\,(x^2 - 6x + 9)\), y \(x^2 - 6x + 9 = (x - 3)^2\). Entonces \(g(x) = x\,(x - 3)^2\)
P: Raíces: \(0\) de orden 1 (**atraviesa**) y \(3\) de orden 2 (**rebota**). Ordenada al origen: \(g(0) = 0\), el punto \((0;\ 0)\)
P: Signos: a la izquierda de 0 es negativa; entre 0 y 3 es positiva; en 3 rebota y sigue positiva. \(C^+ = (0;\ 3) \cup (3;\ +\infty)\) y \(C^- = (-\infty;\ 0)\)
P: Extremos: en 3 rebota desde arriba hacia arriba, así que \((3;\ 0)\) es un mínimo. Entre 0 y 3 la curva sube y vuelve a bajar; con una tabla de valores (\(g(1) = 4\), \(g(2) = 2\)) vemos que el punto más alto es \((1;\ 4)\): un máximo.
P: Graficamos uniendo todo con una curva suave.
G: x -1..5 y -3..6 | 2:pt 0,0 (0; 0) | 2:pt 3,0 (3; 0) | 4:pt 1,4 máx (1; 4) | 5:fn 1,-6,9,0
A: \(g(x) = x\,(x - 3)^2\) · \(C^+ = (0;\ 3) \cup (3;\ +\infty)\) · \(C^- = (-\infty;\ 0)\) · crece en \((-\infty;\ 1) \cup (3;\ +\infty)\) · decrece en \((1;\ 3)\)
`;
