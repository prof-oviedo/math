// Materia pendiente: exámenes de ejemplo con su resolución (formato explicado en notes.js, "Materia pendiente").
// Para sumar un examen: empezá con "# id | año | título | pdf sin respuestas (opcional)" (el id no se repite; año = 1, 2, 4 o 5).
window.PEND=String.raw`
# pe2a | 2 | Examen de ejemplo 1
> Un examen como los que se toman para acreditar 2.º año. El examen real puede ser distinto: pueden cambiar los ejercicios y la cantidad.
## Operaciones combinadas con números enteros
T: Resolvé: \((-3)^2 - 4\cdot(-2) + \sqrt[3]{-27} : (-3)\)
E:
P: Separamos en términos (cortamos en cada + y − que no está dentro de un paréntesis): \((-3)^2\) ; \(-\,4\cdot(-2)\) ; \(+\sqrt[3]{-27} : (-3)\)
P: Resolvemos potencias y raíces: \((-3)^2 = 9\) y \(\sqrt[3]{-27} = -3\)
P: Resolvemos multiplicaciones y divisiones, con la regla de los signos: \(-4\cdot(-2) = +8\) y \((-3) : (-3) = +1\)
P: Sumamos los resultados de cada término: \(9 + 8 + 1 = 18\)
A: \(18\)
## Ecuación con números enteros
T: Resolvé la ecuación: \(3\cdot(x - 4) + 5 = 2x - 1\)
E:
P: Aplicamos la propiedad distributiva: \(3x - 12 + 5 = 2x - 1\)
P: Juntamos los números del primer miembro: \(3x - 7 = 2x - 1\)
P: Pasamos las \(x\) a un miembro y los números al otro: \(3x - 2x = -1 + 7\)
P: Resolvemos: \(x = 6\)
P: Verificamos: \(3\cdot(6 - 4) + 5 = 11\) y \(2\cdot 6 - 1 = 11\). Da lo mismo en los dos miembros.
A: \(x = 6\)
## Ecuación con potencia
T: Resolvé la ecuación: \(2x^2 - 5 = 45\)
E:
P: Despejamos: \(2x^2 = 45 + 5 = 50\)
P: \(x^2 = 50 : 2 = 25\)
P: Sacamos raíz cuadrada. Como el exponente es par, hay dos soluciones: \(x = 5\) o \(x = -5\)
A: \(x = 5\) o \(x = -5\)
## Operaciones combinadas con números racionales
T: Resolvé, pasando primero el número decimal a fracción: \(0,\overset{\frown}{3} + \frac{5}{6} : \frac{5}{4} - \left(\frac{1}{2}\right)^2\)
E:
P: Pasamos el decimal a fracción: \(0,\overset{\frown}{3} = \frac{3}{9} = \frac{1}{3}\)
P: Resolvemos la potencia: \(\left(\frac{1}{2}\right)^2 = \frac{1}{4}\)
P: Resolvemos la división (multiplicamos por la fracción inversa): \(\frac{5}{6} : \frac{5}{4} = \frac{5}{6}\cdot\frac{4}{5} = \frac{4}{6} = \frac{2}{3}\)
P: Sumamos y restamos: \(\frac{1}{3} + \frac{2}{3} - \frac{1}{4} = 1 - \frac{1}{4} = \frac{3}{4}\)
A: \(\frac{3}{4}\)
## Problema con ecuación
T: La suma de un número y su doble, disminuida en 7, es igual a 20. ¿Cuál es el número?
E:
P: Llamamos \(x\) al número. Su doble es \(2x\).
P: Planteamos la ecuación: \(x + 2x - 7 = 20\)
P: Resolvemos: \(3x = 27\), entonces \(x = 9\)
P: Verificamos: \(9 + 18 - 7 = 20\)
A: El número es 9.
## Teorema de Pitágoras
T: Los catetos de un triángulo rectángulo miden 9 cm y 12 cm. Calculá la medida de la hipotenusa.
T: {tri:9,12,x}
E:
P: Por el teorema de Pitágoras: \(x^2 = 9^2 + 12^2\)
P: \(x^2 = 81 + 144 = 225\)
P: \(x = \sqrt{225} = 15\)
A: La hipotenusa mide 15 cm.

# r1 | 4 | Modelo 1 (2024) | pdf/4-anio-2024-modelo-1.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen). Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Función lineal (2 puntos)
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

# s1 | 5 | Modelo 1 (2025) | pdf/5-anio-2025-modelo-1.pdf
> Aprobás con **más de 7 puntos sobre 10** (más del 70 % del examen) y con los ejercicios **1 (Función cuadrática) y 4 (Función polinómica) aprobados**: sin alguno de esos dos, el examen no se aprueba aunque el puntaje supere el 70 %. Resolvé en hoja aparte y mostrá todo el procedimiento: los resultados sin desarrollo no se tienen en cuenta.
## Función cuadrática · obligatorio (3 puntos)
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
