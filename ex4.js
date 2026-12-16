// Modelos de evaluación de 4.º año (formato explicado en notes.js)
window.EX4=String.raw`
% c1 | Modelo 1
@ Función lineal
? La recta \(B\) pasa por los puntos \((1;\ -1)\) y \((3;\ 5)\). ¿Cuál es su ecuación?
+ \(B\colon y = 3x - 4\)
- \(B\colon y = -3x + 2\)
- \(B\colon y = \frac{1}{3}x - \frac{4}{3}\)
- \(B\colon y = 3x + 4\)
= \(m = \frac{5 - (-1)}{3 - 1} = 3\). Con \((1;\ -1)\): \(y - (-1) = 3\,(x - 1)\).
? La recta \(A\) pasa por el punto \((-1;\ 2)\) y es paralela a la recta \(B\). ¿Cuál es su ecuación?
+ \(A\colon y = 3x + 5\)
- \(A\colon y = - \frac{1}{3}x + \frac{5}{3}\)
- \(A\colon y = 3x - 4\)
- \(A\colon y = 3x - 5\)
= Paralela: misma pendiente \(m = 3\). \(y - 2 = 3\,(x - (-1))\).
? La recta \(C\) pasa por el punto \((1;\ 4)\) y es perpendicular a la recta \(D\colon y = \frac{1}{2}x + 3\). ¿Cuál es la ecuación de \(C\)?
+ \(C\colon y = -2x + 6\)
- \(C\colon y = 2x + 2\)
- \(C\colon y = \frac{1}{2}x + \frac{7}{2}\)
- \(C\colon y = -2x - 6\)
= Perpendicular: pendiente inversa y de signo opuesto a \(\frac{1}{2}\), o sea \(m = -2\). \(y - 4 = -2\,(x - 1)\).
? ¿Cuáles son las raíces de las rectas \(A\) y \(B\)?
+ \(A\colon x = - \frac{5}{3}\) y \(B\colon x = \frac{4}{3}\)
- \(A\colon x = \frac{5}{3}\) y \(B\colon x = - \frac{4}{3}\)
- \(A\colon x = \frac{3}{5}\) y \(B\colon x = - \frac{3}{4}\)
- \(A\colon x = 5\) y \(B\colon x = -4\)
= Se iguala cada ecuación a cero: \(3x + 5 = 0\) y \(3x - 4 = 0\).
? ¿Cuáles son las raíces de las rectas \(C\) y \(D\)?
+ \(C\colon x = 3\) y \(D\colon x = -6\)
- \(C\colon x = -3\) y \(D\colon x = 6\)
- \(C\colon x = 3\) y \(D\colon x = 6\)
- \(C\colon x = 6\) y \(D\colon x = 3\)
= \(-2x + 6 = 0\) y \(\frac{1}{2}x + 3 = 0\).
@ Sistemas de ecuaciones
? Resolvé por **sustitución**: \(\begin{cases} 2y = 14 - 2x \\ 3x - y = 5 \end{cases}\)
+ \((x;\ y) = (3;\ 4)\)
- \((x;\ y) = (4;\ 3)\)
- \((x;\ y) = (-3;\ 4)\)
- \((x;\ y) = (3;\ -4)\)
= Verificación: \((x;\ y) = (3;\ 4)\) cumple las dos ecuaciones. En el gráfico, las dos rectas se cortan en ese punto.
? Resolvé por **igualación**: \(\begin{cases} y = 3x - 2 \\ y = -x + 10 \end{cases}\)
+ \((x;\ y) = (3;\ 7)\)
- \((x;\ y) = (7;\ 3)\)
- \((x;\ y) = (-3;\ 7)\)
- \((x;\ y) = (3;\ -7)\)
= Verificación: \((x;\ y) = (3;\ 7)\) cumple las dos ecuaciones. En el gráfico, las dos rectas se cortan en ese punto.
? Resolvé por **suma y resta**: \(\begin{cases} 2x + 3y = 13 \\ 4x - 3y = -1 \end{cases}\)
+ \((x;\ y) = (2;\ 3)\)
- \((x;\ y) = (3;\ 2)\)
- \((x;\ y) = (-2;\ 3)\)
- \((x;\ y) = (2;\ -3)\)
= Verificación: \((x;\ y) = (2;\ 3)\) cumple las dos ecuaciones. En el gráfico, las dos rectas se cortan en ese punto.
? En un kiosco se vendieron 60 alfajores entre simples (a $900) y triples (a $1500), y se recaudó un total de $66 000. ¿Cuántos alfajores de cada tipo se vendieron?
+ 40 simples y 20 triples
- 20 simples y 40 triples
- 45 simples y 15 triples
- 35 simples y 25 triples
= \(x + y = 60\) y \(900x + 1500y = 66\,000\). Resolviendo: \(x = 40\), \(y = 20\).
@ Ecuaciones de segundo grado
? Resolvé: \(x^2 - 20 = 44\)
+ \(x = 8\) o \(x = -8\)
- \(x = -8\)
- \(x = 9\) o \(x = -7\)
- \(x = 8\)
= Llevando todo a un miembro queda \(x^{2} - 64 = 0\).
? Resolvé: \(2(x - 3)^2 = x(x - 6) + 18\)
+ \(x = 6\) o \(x = 0\)
- \(x = 0\) o \(x = -6\)
- \(x = 6\)
- \(x = 7\) o \(x = 1\)
= Llevando todo a un miembro queda \(x^{2} - 6 x = 0\).
? Resolvé: \(x^2 + x = 30\)
+ \(x = 5\) o \(x = -6\)
- \(x = 6\) o \(x = -5\)
- \(x = -6\)
- \(x = -5\) o \(x = -6\)
= Llevando todo a un miembro queda \(x^{2} + x - 30 = 0\).
? Resolvé: \(2x(x + 4) = (x + 5)^2 - 1\)
+ \(x = 6\) o \(x = -4\)
- \(x = 4\) o \(x = -6\)
- \(x = 6\)
- \(x = 7\) o \(x = -3\)
= Llevando todo a un miembro queda \(x^{2} - 2 x - 24 = 0\).
? Resolvé: \(3(x - 1)^2 + 5 = 32\)
+ \(x = 4\) o \(x = -2\)
- \(x = 2\) o \(x = -4\)
- \(x = 4\)
- \(x = 5\) o \(x = -1\)
= Llevando todo a un miembro queda \(3 x^{2} - 6 x - 24 = 0\).
? Un número positivo aumentado en su cuadrado da como resultado 90. ¿Cuál es ese número?
+ El número es 9.
- El número es 10.
- El número es 9 o -10.
- El número es 8.
= \(x + x^2 = 90\): \(x = 9\) o \(x = -10\). Se descarta el negativo.
? En un rectángulo, la base mide 5 unidades más que la altura. Si su área es de 84 unidades cuadradas, ¿cuáles son sus dimensiones?
+ Altura 7 y base 12.
- Altura 12 y base 7.
- Altura 6 y base 11.
- Altura 8 y base 13.
= \(h\,(h + 5) = 84\), entonces \(h^2 + 5h - 84 = 0\): \(h = 7\) (se descarta la solución negativa).
@ Función cuadrática
? ¿Cuál es la función cuadrática que pasa por los puntos \((-3;\ 0)\), \((4;\ 0)\) y \((2;\ -20)\)? (forma factorizada y polinómica)
+ \(f(x) = 2(x + 3)(x - 4) = 2 x^{2} - 2 x - 24\)
- \(f(x) = (x + 3)(x - 4) = x^{2} - x - 12\)
- \(f(x) = 2(x - 3)(x + 4) = 2 x^{2} + 2 x - 24\)
- \(f(x) = -2(x + 3)(x - 4) = - 2 x^{2} + 2 x + 24\)
= \(f(x) = a(x - (-3))(x - 4)\). Con el punto \((2;\ -20)\): \(-20 = a\cdot(5)\cdot(-2)\), entonces \(a = 2\).
? ¿Cuál es la función de vértice \((-2;\ -9)\) y coeficiente principal \(1\)? (forma canónica y polinómica)
+ \(f(x) = (x + 2)^{2} - 9 = x^{2} + 4 x - 5\)
- \(f(x) = (x - 2)^{2} - 9 = x^{2} - 4 x - 5\)
- \(f(x) = -(x + 2)^{2} - 9 = - x^{2} - 4 x - 13\)
- \(f(x) = (x + 2)^{2} + 9 = x^{2} + 4 x + 13\)
= \(f(x) = (x + 2)^{2} - 9\). Se desarrolla el cuadrado del binomio y se distribuye el 1.
? Para \(f(x) = x^{2} - 4 x - 12\): ¿cuáles son sus raíces?
+ \(x = 6\) o \(x = -2\)
- \(x = 2\) o \(x = -6\)
- \(x = 8\) o \(x = -2\)
- \(x = 7\) o \(x = -3\)
= Fórmula resolvente con \(a = 1\), \(b = -4\), \(c = -12\).
? Para \(f(x) = x^{2} - 4 x - 12\): ¿cuál es el vértice?
+ \(V = (2;\ -16)\)
- \(V = (-2;\ 0)\)
- \(V = (2;\ 16)\)
- \(V = (-16;\ 2)\)
= \(x_v = -\frac{-4}{2\cdot(1)} = 2\) y \(y_v = f(2) = -16\).
? Para \(f(x) = x^{2} - 4 x - 12\): ¿cuáles son el eje de simetría y la ordenada al origen?
+ Eje \(x = 2\); ordenada al origen \(-12\).
- Eje \(x = -16\); ordenada al origen \(-12\).
- Eje \(x = 2\); ordenada al origen \(-16\).
- Eje \(x = -2\); ordenada al origen \(12\).
= El eje es la recta vertical que pasa por el vértice; la ordenada al origen es \(f(0) = -12\).
? Para \(f(x) = x^{2} - 4 x - 12\): ¿cuál es la imagen y cómo es el crecimiento?
+ \(\text{Im} = [-16;\ +\infty)\). Decrece en \((-\infty;\ 2)\) y crece en \((2;\ +\infty)\).
- \(\text{Im} = (-\infty;\ -16]\). Crece en \((-\infty;\ 2)\) y decrece en \((2;\ +\infty)\).
- \(\text{Im} = [-16;\ +\infty)\). Crece en \((-\infty;\ 2)\) y decrece en \((2;\ +\infty)\).
- \(\text{Im} = (-\infty;\ -16]\). Decrece en \((-\infty;\ 2)\) y crece en \((2;\ +\infty)\).
= Como \(a = 1\), la parábola abre hacia arriba y el vértice es \((2;\ -16)\).
? Para \(f(x) = x^{2} - 4 x - 12\): ¿cuáles son los conjuntos de positividad y de negatividad?
+ \(C^+ = (-\infty;\ -2) \cup (6;\ +\infty)\) y \(C^- = (-2;\ 6)\)
- \(C^+ = (-2;\ 6)\) y \(C^- = (-\infty;\ -2) \cup (6;\ +\infty)\)
- \(C^+ = (2;\ +\infty)\) y \(C^- = (-\infty;\ 2)\)
- \(C^+ = (-\infty;\ -6) \cup (2;\ +\infty)\) y \(C^- = (-6;\ 2)\)
= Las raíces son \(-2\) y \(6\) y la parábola abre hacia arriba.
? Para \(f(x) = x^{2} - 4 x - 12\): ¿cuáles son la forma canónica y la factorizada?
+ Canónica \((x - 2)^{2} - 16\); factorizada \((x + 2)(x - 6)\)
- Canónica \((x + 2)^{2} - 16\); factorizada \((x - 2)(x + 6)\)
- Canónica \((x - 2)^{2} + 16\); factorizada \((x + 2)(x - 6)\)
- Canónica \((x - 2)^{2} - 16\); factorizada \((x - 2)(x + 6)\)
= Canónica con el vértice \((2;\ -16)\); factorizada con las raíces \(-2\) y \(6\). {poly:1;-2:1,6:1}
? Desde un balcón se lanza una pelota hacia arriba y su altura está dada por \(h(t) = -t^2 + 8t + 9\) (\(t\) en segundos, \(h\) en metros). ¿Cuál es la altura máxima y en qué momento la alcanza?
+ Altura máxima de 25 m a los 4 s.
- Altura máxima de 4 m a los 25 s.
- Altura máxima de 9 m a los 4 s.
- Altura máxima de -39 m a los -4 s.
= El máximo está en el vértice: \(x_v = -\frac{8}{2\cdot(-1)} = 4\) y el valor es \(25\).
@ Polinomios
? Con la regla de Ruffini: \((x^{3} - 4 x^{2} + x + 6) : (x - 2)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = x^{2} - 2 x - 3\), \(R = 0\)
- \(C(x) = x^{2} - 6 x + 13\), \(R = -20\)
- \(C(x) = x^{2} - 2 x - 3\), \(R = 2\)
- \(C(x) = x^{2} - 2 x - 2\), \(R = -1\)
= En Ruffini se usa \(2\). Teorema del resto: \(R = P(2) = 0\).
? Con la regla de Ruffini: \((x^{4} + 2 x^{3} - x^{2} + 3 x - 5) : (x + 3)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = x^{3} - x^{2} + 2 x - 3\), \(R = 4\)
- \(C(x) = x^{3} + 5 x^{2} + 14 x + 45\), \(R = 130\)
- \(C(x) = x^{3} - x^{2} + 2 x - 3\), \(R = -4\)
- \(C(x) = x^{4} - x^{3} + 2 x^{2} - 3 x\), \(R = 4\)
= En Ruffini se usa \(-3\). Teorema del resto: \(R = P(-3) = 4\).
? Con la regla de Ruffini: \((x^{3} + 2 x^{2} - 5 x + 1) : (x - 1)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = x^{2} + 3 x - 2\), \(R = -1\)
- \(C(x) = x^{2} + x - 6\), \(R = 7\)
- \(C(x) = x^{2} + 3 x - 2\), \(R = 1\)
- \(C(x) = x^{3} + 3 x^{2} - 2 x\), \(R = -1\)
= En Ruffini se usa \(1\). Teorema del resto: \(R = P(1) = -1\).
? Con la regla de Ruffini: \((- x^{4} + 3 x^{3} + x^{2} - 2 x + 4) : (x - 2)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = - x^{3} + x^{2} + 3 x + 4\), \(R = 12\)
- \(C(x) = - x^{3} + 5 x^{2} - 9 x + 16\), \(R = -28\)
- \(C(x) = - x^{3} + x^{2} + 3 x + 4\), \(R = -12\)
- \(C(x) = - x^{4} + x^{3} + 3 x^{2} + 4 x\), \(R = 12\)
= En Ruffini se usa \(2\). Teorema del resto: \(R = P(2) = 12\).
? Resolvé: \((x + 3)^2 - (x^3 - 4x^2 + x + 6) : (x - 2) + 2\cdot(x^2 - 3x)\)
+ \(2 x^{2} + 2 x + 12\)
- \(2 x^{2} - 4 x + 12\)
- \(2 x^{2} - 2 x + 6\)
- \(2 x^{2} + 4 x + 12\)
= Primero se resuelven la potencia, la división (con Ruffini) y la multiplicación; después se suman y restan los términos semejantes.
? Resolvé: \((x - 2)^3 + (x^3 + x^2 - 10x + 8) : (x + 4) - 3x\cdot(x - 1)\)
+ \(x^{3} - 8 x^{2} + 12 x - 6\)
- \(x^{3} - 2 x^{2} - 6\)
- \(x^{3} - 8 x^{2} + 6 x - 6\)
- \(x^{3} - 8 x^{2} + 14 x - 6\)
= Primero se resuelven la potencia, la división (con Ruffini) y la multiplicación; después se suman y restan los términos semejantes.
? Resolvé: \(2x\cdot(x^2 - 3x + 2) - (x^3 - 2x^2 - x + 2) : (x - 1) + (x + 4)^2\)
+ \(2 x^{3} - 6 x^{2} + 13 x + 18\)
- \(2 x^{3} - 6 x^{2} + 5 x + 18\)
- \(2 x^{3} - 6 x^{2} + 11 x + 14\)
- \(2 x^{3} - 6 x^{2} + 15 x + 18\)
= Primero se resuelven la potencia, la división (con Ruffini) y la multiplicación; después se suman y restan los términos semejantes.
@ Raíces de un polinomio
? ¿Cuál de los gráficos corresponde a \(f(x) = (x + 3)^{2}(x - 1)(x - 3)\)?
+ {poly:1;-3:2,1:1,3:1}
- {poly:1;-3:1,1:2,3:1}
- {poly:-1;-3:2,1:1,3:1}
- {poly:1;-3:1,1:1,3:2}
= \(x = -3\): mult. 2, toca; \(x = 1\): mult. 1, corta; \(x = 3\): mult. 1, corta.
? ¿Cuál de los gráficos representa a \(h(x) = x^{2}(x - 2)^{4}(x + 1)(x + 4)^{3}\)?
+ {poly:1;0:2,2:4,-1:1,-4:3}
- {poly:1;0:1,2:4,-1:2,-4:3}
- {poly:-1;0:2,2:4,-1:1,-4:3}
- {poly:1;0:2,-2:4,1:1,4:3}
= \(x = -4\): mult. 3, corta; \(x = -1\): mult. 1, corta; \(x = 0\): mult. 2, toca; \(x = 2\): mult. 4, toca.
? Dada \(g(x) = (x - 4)(x + 1)^{2}(x + 3)\), ¿cuáles son sus raíces con su multiplicidad?
+ \(x = -3\) (mult. 1); \(x = -1\) (mult. 2); \(x = 4\) (mult. 1)
- \(x = -4\) (mult. 1); \(x = 1\) (mult. 2); \(x = 3\) (mult. 1)
- \(x = -3\) (mult. 1); \(x = -1\) (mult. 1); \(x = 4\) (mult. 1)
- \(x = -3\) (mult. 2); \(x = -1\) (mult. 1); \(x = 4\) (mult. 2)
= \(x = -3\): mult. 1, corta; \(x = -1\): mult. 2, toca; \(x = 4\): mult. 1, corta. {poly:1;4:1,-1:2,-3:1}
? Para la misma \(g(x) = (x - 4)(x + 1)^{2}(x + 3)\): ¿cuál es su grado y cómo se comporta en los extremos?
+ Grado 4: los dos extremos van hacia \(+\infty\).
- Grado 3: el extremo izquierdo va hacia \(-\infty\) y el derecho hacia \(+\infty\).
- Grado 4: los dos extremos van hacia \(-\infty\).
- Grado 5: el extremo izquierdo va hacia \(-\infty\) y el derecho hacia \(+\infty\).
= El grado es la suma de las multiplicidades y el coeficiente principal es positivo. Corta o toca en cada raíz según su multiplicidad.
? Hay que inventar una función que cumpla: grado 7; exactamente 4 raíces reales distintas; al menos una de multiplicidad par mayor que 2 y al menos dos de multiplicidad 1. ¿Cuál de estas funciones cumple **todas** las condiciones?
+ \(h(x) = (x + 2)x^{4}(x - 1)(x - 3)\)
- \(h(x) = (x + 2)x^{4}(x - 1)(x - 3)^{2}\)
- \(h(x) = (x + 2)x^{3}(x - 1)^{2}(x - 3)\)
- \(h(x) = (x + 2)x^{4}(x - 3)^{2}\)
= \((x + 2)x^{4}(x - 1)(x - 3)\): grado 7, 4 raíces distintas, multiplicidades 1, 4, 1, 1. Cada una de las otras falla en alguna condición. {poly:1;-2:1,0:4,1:1,3:1}
% c2 | Modelo 2
@ Función lineal
? La recta \(B\) pasa por los puntos \((-2;\ 7)\) y \((1;\ -2)\). ¿Cuál es su ecuación?
+ \(B\colon y = -3x + 1\)
- \(B\colon y = 3x + 13\)
- \(B\colon y = - \frac{1}{3}x + \frac{19}{3}\)
- \(B\colon y = -3x - 1\)
= \(m = \frac{-2 - 7}{1 - (-2)} = -3\). Con \((-2;\ 7)\): \(y - 7 = -3\,(x - (-2))\).
? La recta \(A\) pasa por el punto \((2;\ 1)\) y es paralela a la recta \(B\). ¿Cuál es su ecuación?
+ \(A\colon y = -3x + 7\)
- \(A\colon y = \frac{1}{3}x + \frac{1}{3}\)
- \(A\colon y = -3x + 1\)
- \(A\colon y = -3x - 7\)
= Paralela: misma pendiente \(m = -3\). \(y - 1 = -3\,(x - 2)\).
? La recta \(C\) pasa por el punto \((-2;\ 5)\) y es perpendicular a la recta \(D\colon y = \frac{1}{4}x - 2\). ¿Cuál es la ecuación de \(C\)?
+ \(C\colon y = -4x - 3\)
- \(C\colon y = 4x + 13\)
- \(C\colon y = \frac{1}{4}x + \frac{11}{2}\)
- \(C\colon y = -4x + 3\)
= Perpendicular: pendiente inversa y de signo opuesto a \(\frac{1}{4}\), o sea \(m = -4\). \(y - 5 = -4\,(x - (-2))\).
? ¿Cuáles son las raíces de las rectas \(A\) y \(B\)?
+ \(A\colon x = \frac{7}{3}\) y \(B\colon x = \frac{1}{3}\)
- \(A\colon x = - \frac{7}{3}\) y \(B\colon x = - \frac{1}{3}\)
- \(A\colon x = - \frac{3}{7}\) y \(B\colon x = -3\)
- \(A\colon x = 7\) y \(B\colon x = 1\)
= Se iguala cada ecuación a cero: \(-3x + 7 = 0\) y \(-3x + 1 = 0\).
? ¿Cuáles son las raíces de las rectas \(C\) y \(D\)?
+ \(C\colon x = - \frac{3}{4}\) y \(D\colon x = 8\)
- \(C\colon x = \frac{3}{4}\) y \(D\colon x = -8\)
- \(C\colon x = - \frac{3}{4}\) y \(D\colon x = -8\)
- \(C\colon x = -3\) y \(D\colon x = -2\)
= \(-4x - 3 = 0\) y \(\frac{1}{4}x - 2 = 0\).
@ Sistemas de ecuaciones
? Resolvé por **igualación**: \(\begin{cases} 3y = 15 - 3x \\ 2x - y = 4 \end{cases}\)
+ \((x;\ y) = (3;\ 2)\)
- \((x;\ y) = (2;\ 3)\)
- \((x;\ y) = (-3;\ 2)\)
- \((x;\ y) = (3;\ -2)\)
= Verificación: \((x;\ y) = (3;\ 2)\) cumple las dos ecuaciones. En el gráfico, las dos rectas se cortan en ese punto.
? Resolvé por **sustitución**: \(\begin{cases} y = -3x + 1 \\ 2x + y = -1 \end{cases}\)
+ \((x;\ y) = (2;\ -5)\)
- \((x;\ y) = (-5;\ 2)\)
- \((x;\ y) = (-2;\ -5)\)
- \((x;\ y) = (2;\ 5)\)
= Verificación: \((x;\ y) = (2;\ -5)\) cumple las dos ecuaciones. En el gráfico, las dos rectas se cortan en ese punto.
? Resolvé por **suma y resta**: \(\begin{cases} 5x + 2y = 4 \\ 3x - 2y = 12 \end{cases}\)
+ \((x;\ y) = (2;\ -3)\)
- \((x;\ y) = (-3;\ 2)\)
- \((x;\ y) = (-2;\ -3)\)
- \((x;\ y) = (2;\ 3)\)
= Verificación: \((x;\ y) = (2;\ -3)\) cumple las dos ecuaciones. En el gráfico, las dos rectas se cortan en ese punto.
? En una librería se vendieron 75 lapiceras entre comunes (a $800) y de gel (a $1400), y se recaudó un total de $81 000. ¿Cuántas lapiceras de cada tipo se vendieron?
+ 40 comunes y 35 de gel
- 35 comunes y 40 de gel
- 45 comunes y 30 de gel
- 50 comunes y 25 de gel
= \(x + y = 75\) y \(800x + 1400y = 81\,000\). Resolviendo: \(x = 40\), \(y = 35\).
@ Ecuaciones de segundo grado
? Resolvé: \(x^2 - 30 = 19\)
+ \(x = 7\) o \(x = -7\)
- \(x = -7\)
- \(x = 8\) o \(x = -6\)
- \(x = 7\)
= Llevando todo a un miembro queda \(x^{2} - 49 = 0\).
? Resolvé: \(2(x + 2)^2 = x(x + 4) + 29\)
+ \(x = 3\) o \(x = -7\)
- \(x = 7\) o \(x = -3\)
- \(x = -7\)
- \(x = 4\) o \(x = -6\)
= Llevando todo a un miembro queda \(x^{2} + 4 x - 21 = 0\).
? Resolvé: \(x^2 + 3x = 28\)
+ \(x = 4\) o \(x = -7\)
- \(x = 7\) o \(x = -4\)
- \(x = -7\)
- \(x = 5\) o \(x = -6\)
= Llevando todo a un miembro queda \(x^{2} + 3 x - 28 = 0\).
? Resolvé: \(2x(x + 3) = (x + 4)^2 - 1\)
+ \(x = 5\) o \(x = -3\)
- \(x = 3\) o \(x = -5\)
- \(x = 5\)
- \(x = 6\) o \(x = -2\)
= Llevando todo a un miembro queda \(x^{2} - 2 x - 15 = 0\).
? Resolvé: \(2(x + 3)^2 - 7 = 43\)
+ \(x = 2\) o \(x = -8\)
- \(x = 8\) o \(x = -2\)
- \(x = -8\)
- \(x = 3\) o \(x = -7\)
= Llevando todo a un miembro queda \(2 x^{2} + 12 x - 32 = 0\).
? Un número positivo disminuido en su cuadrado da como resultado \(-56\). ¿Cuál es ese número?
+ El número es 8.
- El número es 7.
- El número es 8 o -7.
- El número es 9.
= \(x - x^2 = -56\): \(x = 8\) o \(x = -7\). Se descarta el negativo.
? En un rectángulo, la base mide 7 unidades más que la altura. Si su área es de 98 unidades cuadradas, ¿cuáles son sus dimensiones?
+ Altura 7 y base 14.
- Altura 14 y base 7.
- Altura 6 y base 13.
- Altura 8 y base 15.
= \(h\,(h + 7) = 98\), entonces \(h^2 + 7h - 98 = 0\): \(h = 7\) (se descarta la solución negativa).
@ Función cuadrática
? ¿Cuál es la función cuadrática que pasa por los puntos \((-1;\ 0)\), \((6;\ 0)\) y \((2;\ 24)\)? (forma factorizada y polinómica)
+ \(f(x) = -2(x + 1)(x - 6) = - 2 x^{2} + 10 x + 12\)
- \(f(x) = (x + 1)(x - 6) = x^{2} - 5 x - 6\)
- \(f(x) = -2(x - 1)(x + 6) = - 2 x^{2} - 10 x + 12\)
- \(f(x) = 2(x + 1)(x - 6) = 2 x^{2} - 10 x - 12\)
= \(f(x) = a(x - (-1))(x - 6)\). Con el punto \((2;\ 24)\): \(24 = a\cdot(3)\cdot(-4)\), entonces \(a = -2\).
? ¿Cuál es la función de vértice \((-3;\ 8)\) y coeficiente principal \(-1\)? (forma canónica y polinómica)
+ \(f(x) = -(x + 3)^{2} + 8 = - x^{2} - 6 x - 1\)
- \(f(x) = -(x - 3)^{2} + 8 = - x^{2} + 6 x - 1\)
- \(f(x) = (x + 3)^{2} + 8 = x^{2} + 6 x + 17\)
- \(f(x) = -(x + 3)^{2} - 8 = - x^{2} - 6 x - 17\)
= \(f(x) = -(x + 3)^{2} + 8\). Se desarrolla el cuadrado del binomio y se distribuye el -1.
? Para \(f(x) = - x^{2} - 2 x + 15\): ¿cuáles son sus raíces?
+ \(x = 3\) o \(x = -5\)
- \(x = 5\) o \(x = -3\)
- \(x = 5\) o \(x = -5\)
- \(x = 4\) o \(x = -6\)
= Fórmula resolvente con \(a = -1\), \(b = -2\), \(c = 15\).
? Para \(f(x) = - x^{2} - 2 x + 15\): ¿cuál es el vértice?
+ \(V = (-1;\ 16)\)
- \(V = (1;\ 12)\)
- \(V = (-1;\ -16)\)
- \(V = (16;\ -1)\)
= \(x_v = -\frac{-2}{2\cdot(-1)} = -1\) y \(y_v = f(-1) = 16\).
? Para \(f(x) = - x^{2} - 2 x + 15\): ¿cuáles son el eje de simetría y la ordenada al origen?
+ Eje \(x = -1\); ordenada al origen \(15\).
- Eje \(x = 16\); ordenada al origen \(15\).
- Eje \(x = -1\); ordenada al origen \(16\).
- Eje \(x = 1\); ordenada al origen \(-15\).
= El eje es la recta vertical que pasa por el vértice; la ordenada al origen es \(f(0) = 15\).
? Para \(f(x) = - x^{2} - 2 x + 15\): ¿cuál es la imagen y cómo es el crecimiento?
+ \(\text{Im} = (-\infty;\ 16]\). Crece en \((-\infty;\ -1)\) y decrece en \((-1;\ +\infty)\).
- \(\text{Im} = [16;\ +\infty)\). Decrece en \((-\infty;\ -1)\) y crece en \((-1;\ +\infty)\).
- \(\text{Im} = (-\infty;\ 16]\). Decrece en \((-\infty;\ -1)\) y crece en \((-1;\ +\infty)\).
- \(\text{Im} = [16;\ +\infty)\). Crece en \((-\infty;\ -1)\) y decrece en \((-1;\ +\infty)\).
= Como \(a = -1\), la parábola abre hacia abajo y el vértice es \((-1;\ 16)\).
? Para \(f(x) = - x^{2} - 2 x + 15\): ¿cuáles son los conjuntos de positividad y de negatividad?
+ \(C^+ = (-5;\ 3)\) y \(C^- = (-\infty;\ -5) \cup (3;\ +\infty)\)
- \(C^+ = (-\infty;\ -5) \cup (3;\ +\infty)\) y \(C^- = (-5;\ 3)\)
- \(C^+ = (-1;\ +\infty)\) y \(C^- = (-\infty;\ -1)\)
- \(C^+ = (-3;\ 5)\) y \(C^- = (-\infty;\ -3) \cup (5;\ +\infty)\)
= Las raíces son \(-5\) y \(3\) y la parábola abre hacia abajo.
? Para \(f(x) = - x^{2} - 2 x + 15\): ¿cuáles son la forma canónica y la factorizada?
+ Canónica \(-(x + 1)^{2} + 16\); factorizada \(-(x + 5)(x - 3)\)
- Canónica \(-(x - 1)^{2} + 16\); factorizada \(-(x - 5)(x + 3)\)
- Canónica \(-(x + 1)^{2} - 16\); factorizada \(-(x + 5)(x - 3)\)
- Canónica \(-(x + 1)^{2} + 16\); factorizada \(-(x - 5)(x + 3)\)
= Canónica con el vértice \((-1;\ 16)\); factorizada con las raíces \(-5\) y \(3\). {poly:-1;-5:1,3:1}
? La ganancia (en miles de pesos) de un emprendimiento según la cantidad \(x\) de tortas vendidas es \(G(x) = -x^2 + 20x - 36\). ¿Para qué cantidad de tortas la ganancia es máxima, y cuál es esa ganancia?
+ Ganancia máxima de 64 mil pesos vendiendo 10 tortas.
- Ganancia máxima de 10 mil pesos vendiendo 64 tortas.
- Ganancia máxima de -36 mil pesos vendiendo 10 tortas.
- Ganancia máxima de -336 mil pesos vendiendo -10 tortas.
= El máximo está en el vértice: \(x_v = -\frac{20}{2\cdot(-1)} = 10\) y el valor es \(64\).
@ Polinomios
? Con la regla de Ruffini: \((x^{3} - 2 x^{2} - 5 x + 6) : (x - 3)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = x^{2} + x - 2\), \(R = 0\)
- \(C(x) = x^{2} - 5 x + 10\), \(R = -24\)
- \(C(x) = x^{2} + x - 2\), \(R = 2\)
- \(C(x) = x^{2} + x - 2\), \(R = 3\)
= En Ruffini se usa \(3\). Teorema del resto: \(R = P(3) = 0\).
? Con la regla de Ruffini: \((x^{4} - x^{3} + 2 x^{2} + x - 4) : (x + 1)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = x^{3} - 2 x^{2} + 4 x - 3\), \(R = -1\)
- \(C(x) = x^{3} + 2 x + 3\), \(R = -1\)
- \(C(x) = x^{3} - 2 x^{2} + 4 x - 3\), \(R = 1\)
- \(C(x) = x^{4} - 2 x^{3} + 4 x^{2} - 3 x\), \(R = -1\)
= En Ruffini se usa \(-1\). Teorema del resto: \(R = P(-1) = -1\).
? Con la regla de Ruffini: \((x^{3} + 4 x^{2} - 3 x - 2) : (x + 2)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = x^{2} + 2 x - 7\), \(R = 12\)
- \(C(x) = x^{2} + 6 x + 9\), \(R = 16\)
- \(C(x) = x^{2} + 2 x - 7\), \(R = -12\)
- \(C(x) = x^{3} + 2 x^{2} - 7 x\), \(R = 12\)
= En Ruffini se usa \(-2\). Teorema del resto: \(R = P(-2) = 12\).
? Con la regla de Ruffini: \((- x^{4} + 2 x^{3} + 3 x^{2} - x + 5) : (x - 3)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = - x^{3} - x^{2} - 1\), \(R = 2\)
- \(C(x) = - x^{3} + 5 x^{2} - 12 x + 35\), \(R = -100\)
- \(C(x) = - x^{3} - x^{2} - 1\), \(R = -2\)
- \(C(x) = - x^{4} - x^{3} - x\), \(R = 2\)
= En Ruffini se usa \(3\). Teorema del resto: \(R = P(3) = 2\).
? Resolvé: \((x + 2)^2 - (x^3 - 6x^2 + 11x - 6) : (x - 3) + 3\cdot(x^2 - x)\)
+ \(3 x^{2} + 4 x + 2\)
- \(3 x^{2} + 2\)
- \(3 x^{2} - 2 x + 6\)
- \(3 x^{2} + 6 x + 2\)
= Primero se resuelven la potencia, la división (con Ruffini) y la multiplicación; después se suman y restan los términos semejantes.
? Resolvé: \((x - 1)^3 + (x^3 + 4x^2 - 7x - 10) : (x + 5) - 2x\cdot(x - 4)\)
+ \(x^{3} - 4 x^{2} + 10 x - 3\)
- \(x^{3} - x^{2} + 7 x - 3\)
- \(x^{3} - 4 x^{2} - 6 x - 3\)
- \(x^{3} - 4 x^{2} + 12 x - 3\)
= Primero se resuelven la potencia, la división (con Ruffini) y la multiplicación; después se suman y restan los términos semejantes.
? Resolvé: \(3x\cdot(x^2 + x - 2) - (x^3 + 2x^2 - 5x - 6) : (x + 1) + (x - 3)^2\)
+ \(3 x^{3} + 3 x^{2} - 13 x + 15\)
- \(3 x^{3} + 3 x^{2} - 7 x + 15\)
- \(3 x^{3} + 3 x^{2} - 11 x + 3\)
- \(3 x^{3} + 3 x^{2} - 11 x + 15\)
= Primero se resuelven la potencia, la división (con Ruffini) y la multiplicación; después se suman y restan los términos semejantes.
@ Raíces de un polinomio
? ¿Cuál de los gráficos corresponde a \(f(x) = (x + 2)(x - 1)(x - 4)^{2}\)?
+ {poly:1;-2:1,1:1,4:2}
- {poly:1;-2:2,1:1,4:1}
- {poly:-1;-2:1,1:1,4:2}
- {poly:1;-2:1,1:2,4:1}
= \(x = -2\): mult. 1, corta; \(x = 1\): mult. 1, corta; \(x = 4\): mult. 2, toca.
? ¿Cuál de los gráficos representa a \(h(x) = x^{3}(x + 3)^{2}(x - 1)(x - 4)^{4}\)?
+ {poly:1;0:3,-3:2,1:1,4:4}
- {poly:1;0:2,-3:3,1:1,4:4}
- {poly:-1;0:3,-3:2,1:1,4:4}
- {poly:1;0:3,3:2,-1:1,-4:4}
= \(x = -3\): mult. 2, toca; \(x = 0\): mult. 3, corta; \(x = 1\): mult. 1, corta; \(x = 4\): mult. 4, toca.
? Dada \(g(x) = (x + 4)(x - 1)^{2}(x - 3)\), ¿cuáles son sus raíces con su multiplicidad?
+ \(x = -4\) (mult. 1); \(x = 1\) (mult. 2); \(x = 3\) (mult. 1)
- \(x = -3\) (mult. 1); \(x = -1\) (mult. 2); \(x = 4\) (mult. 1)
- \(x = -4\) (mult. 1); \(x = 1\) (mult. 1); \(x = 3\) (mult. 1)
- \(x = -4\) (mult. 2); \(x = 1\) (mult. 1); \(x = 3\) (mult. 2)
= \(x = -4\): mult. 1, corta; \(x = 1\): mult. 2, toca; \(x = 3\): mult. 1, corta. {poly:1;-4:1,1:2,3:1}
? Para la misma \(g(x) = (x + 4)(x - 1)^{2}(x - 3)\): ¿cuál es su grado y cómo se comporta en los extremos?
+ Grado 4: los dos extremos van hacia \(+\infty\).
- Grado 3: el extremo izquierdo va hacia \(-\infty\) y el derecho hacia \(+\infty\).
- Grado 4: los dos extremos van hacia \(-\infty\).
- Grado 5: el extremo izquierdo va hacia \(-\infty\) y el derecho hacia \(+\infty\).
= El grado es la suma de las multiplicidades y el coeficiente principal es positivo. Corta o toca en cada raíz según su multiplicidad.
? Hay que inventar una función que cumpla: grado 6; exactamente 3 raíces reales distintas; al menos una de multiplicidad impar mayor que 1 y al menos una de multiplicidad par. ¿Cuál de estas funciones cumple **todas** las condiciones?
+ \(h(x) = (x + 1)^{3}(x - 2)^{2}(x - 4)\)
- \(h(x) = (x + 1)^{3}(x - 2)^{3}\)
- \(h(x) = (x + 1)^{3}(x - 2)(x - 4)\)
- \(h(x) = (x + 1)(x - 2)^{4}(x - 4)\)
= \((x + 1)^{3}(x - 2)^{2}(x - 4)\): grado 6, 3 raíces distintas, multiplicidades 3, 2, 1. Cada una de las otras falla en alguna condición. {poly:1;-1:3,2:2,4:1}
% c3 | Modelo 3
@ Función lineal
? La recta \(B\) pasa por los puntos \((0;\ -5)\) y \((2;\ 3)\). ¿Cuál es su ecuación?
+ \(B\colon y = 4x - 5\)
- \(B\colon y = -4x - 5\)
- \(B\colon y = \frac{1}{4}x - 5\)
- \(B\colon y = 4x + 5\)
= \(m = \frac{3 - (-5)}{2 - 0} = 4\). Con \((0;\ -5)\): \(y - (-5) = 4\,(x - 0)\).
? La recta \(A\) pasa por el punto \((-3;\ -4)\) y es paralela a la recta \(B\). ¿Cuál es su ecuación?
+ \(A\colon y = 4x + 8\)
- \(A\colon y = - \frac{1}{4}x - \frac{19}{4}\)
- \(A\colon y = 4x - 5\)
- \(A\colon y = 4x - 8\)
= Paralela: misma pendiente \(m = 4\). \(y - (-4) = 4\,(x - (-3))\).
? La recta \(C\) pasa por el punto \((1;\ -2)\) y es perpendicular a la recta \(D\colon y = - \frac{1}{4}x + 1\). ¿Cuál es la ecuación de \(C\)?
+ \(C\colon y = 4x - 6\)
- \(C\colon y = -4x + 2\)
- \(C\colon y = - \frac{1}{4}x - \frac{7}{4}\)
- \(C\colon y = 4x + 6\)
= Perpendicular: pendiente inversa y de signo opuesto a \(- \frac{1}{4}\), o sea \(m = 4\). \(y - (-2) = 4\,(x - 1)\).
? ¿Cuáles son las raíces de las rectas \(A\) y \(B\)?
+ \(A\colon x = -2\) y \(B\colon x = \frac{5}{4}\)
- \(A\colon x = 2\) y \(B\colon x = - \frac{5}{4}\)
- \(A\colon x = \frac{1}{2}\) y \(B\colon x = - \frac{4}{5}\)
- \(A\colon x = 8\) y \(B\colon x = -5\)
= Se iguala cada ecuación a cero: \(4x + 8 = 0\) y \(4x - 5 = 0\).
? ¿Cuáles son las raíces de las rectas \(C\) y \(D\)?
+ \(C\colon x = \frac{3}{2}\) y \(D\colon x = 4\)
- \(C\colon x = - \frac{3}{2}\) y \(D\colon x = -4\)
- \(C\colon x = \frac{3}{2}\) y \(D\colon x = -4\)
- \(C\colon x = -6\) y \(D\colon x = 1\)
= \(4x - 6 = 0\) y \(- \frac{1}{4}x + 1 = 0\).
@ Sistemas de ecuaciones
? Resolvé por **igualación**: \(\begin{cases} y = 2x + 3 \\ y = -3x - 12 \end{cases}\)
+ \((x;\ y) = (-3;\ -3)\)
- \((x;\ y) = (3;\ -3)\)
- \((x;\ y) = (-3;\ 3)\)
- \((x;\ y) = (3;\ 3)\)
= Verificación: \((x;\ y) = (-3;\ -3)\) cumple las dos ecuaciones. En el gráfico, las dos rectas se cortan en ese punto.
? Resolvé por **sustitución**: \(\begin{cases} 4y = 8 - 4x \\ 3x - y = 10 \end{cases}\)
+ \((x;\ y) = (3;\ -1)\)
- \((x;\ y) = (-1;\ 3)\)
- \((x;\ y) = (-3;\ -1)\)
- \((x;\ y) = (3;\ 1)\)
= Verificación: \((x;\ y) = (3;\ -1)\) cumple las dos ecuaciones. En el gráfico, las dos rectas se cortan en ese punto.
? Resolvé por **suma y resta**: \(\begin{cases} 3x + 4y = 4 \\ 5x - 4y = 28 \end{cases}\)
+ \((x;\ y) = (4;\ -2)\)
- \((x;\ y) = (-2;\ 4)\)
- \((x;\ y) = (-4;\ -2)\)
- \((x;\ y) = (4;\ 2)\)
= Verificación: \((x;\ y) = (4;\ -2)\) cumple las dos ecuaciones. En el gráfico, las dos rectas se cortan en ese punto.
? En un club se vendieron 90 entradas entre menores (a $1500) y mayores (a $2500), y se recaudó un total de $185 000. ¿Cuántas entradas de cada tipo se vendieron?
+ 40 de menores y 50 de mayores
- 50 de menores y 40 de mayores
- 45 de menores y 45 de mayores
- 35 de menores y 55 de mayores
= \(x + y = 90\) y \(1500x + 2500y = 185\,000\). Resolviendo: \(x = 40\), \(y = 50\).
@ Ecuaciones de segundo grado
? Resolvé: \(x^2 + 12 = 61\)
+ \(x = 7\) o \(x = -7\)
- \(x = -7\)
- \(x = 8\) o \(x = -6\)
- \(x = 7\)
= Llevando todo a un miembro queda \(x^{2} - 49 = 0\).
? Resolvé: \(2(x - 1)^2 = x(x - 6) + 17\)
+ \(x = 3\) o \(x = -5\)
- \(x = 5\) o \(x = -3\)
- \(x = -5\)
- \(x = 4\) o \(x = -4\)
= Llevando todo a un miembro queda \(x^{2} + 2 x - 15 = 0\).
? Resolvé: \(x^2 - 2x = 35\)
+ \(x = 7\) o \(x = -5\)
- \(x = 5\) o \(x = -7\)
- \(x = 7\)
- \(x = 8\) o \(x = -4\)
= Llevando todo a un miembro queda \(x^{2} - 2 x - 35 = 0\).
? Resolvé: \(2x(x + 1) = (x + 3)^2 + 3\)
+ \(x = 6\) o \(x = -2\)
- \(x = 2\) o \(x = -6\)
- \(x = 6\)
- \(x = 7\) o \(x = -1\)
= Llevando todo a un miembro queda \(x^{2} - 4 x - 12 = 0\).
? Resolvé: \(4(x + 1)^2 - 3 = 33\)
+ \(x = 2\) o \(x = -4\)
- \(x = 4\) o \(x = -2\)
- \(x = -4\)
- \(x = 3\) o \(x = -3\)
= Llevando todo a un miembro queda \(4 x^{2} + 8 x - 32 = 0\).
? Un número positivo aumentado en su cuadrado da como resultado 110. ¿Cuál es ese número?
+ El número es 10.
- El número es 11.
- El número es 10 o -11.
- El número es 9.
= \(x + x^2 = 110\): \(x = 10\) o \(x = -11\). Se descarta el negativo.
? En un rectángulo, la base mide 6 unidades más que la altura. Si su área es de 112 unidades cuadradas, ¿cuáles son sus dimensiones?
+ Altura 8 y base 14.
- Altura 14 y base 8.
- Altura 7 y base 13.
- Altura 9 y base 15.
= \(h\,(h + 6) = 112\), entonces \(h^2 + 6h - 112 = 0\): \(h = 8\) (se descarta la solución negativa).
@ Función cuadrática
? ¿Cuál es la función cuadrática que pasa por los puntos \((-4;\ 0)\), \((1;\ 0)\) y \((-1;\ -12)\)? (forma factorizada y polinómica)
+ \(f(x) = 2(x + 4)(x - 1) = 2 x^{2} + 6 x - 8\)
- \(f(x) = (x + 4)(x - 1) = x^{2} + 3 x - 4\)
- \(f(x) = 2(x - 4)(x + 1) = 2 x^{2} - 6 x - 8\)
- \(f(x) = -2(x + 4)(x - 1) = - 2 x^{2} - 6 x + 8\)
= \(f(x) = a(x - (-4))(x - 1)\). Con el punto \((-1;\ -12)\): \(-12 = a\cdot(3)\cdot(-2)\), entonces \(a = 2\).
? ¿Cuál es la función de vértice \((1;\ 4)\) y coeficiente principal \(2\)? (forma canónica y polinómica)
+ \(f(x) = 2(x - 1)^{2} + 4 = 2 x^{2} - 4 x + 6\)
- \(f(x) = 2(x + 1)^{2} + 4 = 2 x^{2} + 4 x + 6\)
- \(f(x) = -2(x - 1)^{2} + 4 = - 2 x^{2} + 4 x + 2\)
- \(f(x) = 2(x - 1)^{2} - 4 = 2 x^{2} - 4 x - 2\)
= \(f(x) = 2(x - 1)^{2} + 4\). Se desarrolla el cuadrado del binomio y se distribuye el 2.
? Para \(f(x) = x^{2} + 2 x - 24\): ¿cuáles son sus raíces?
+ \(x = 4\) o \(x = -6\)
- \(x = 6\) o \(x = -4\)
- \(x = 6\) o \(x = -6\)
- \(x = 5\) o \(x = -7\)
= Fórmula resolvente con \(a = 1\), \(b = 2\), \(c = -24\).
? Para \(f(x) = x^{2} + 2 x - 24\): ¿cuál es el vértice?
+ \(V = (-1;\ -25)\)
- \(V = (1;\ -21)\)
- \(V = (-1;\ 25)\)
- \(V = (-25;\ -1)\)
= \(x_v = -\frac{2}{2\cdot(1)} = -1\) y \(y_v = f(-1) = -25\).
? Para \(f(x) = x^{2} + 2 x - 24\): ¿cuáles son el eje de simetría y la ordenada al origen?
+ Eje \(x = -1\); ordenada al origen \(-24\).
- Eje \(x = -25\); ordenada al origen \(-24\).
- Eje \(x = -1\); ordenada al origen \(-25\).
- Eje \(x = 1\); ordenada al origen \(24\).
= El eje es la recta vertical que pasa por el vértice; la ordenada al origen es \(f(0) = -24\).
? Para \(f(x) = x^{2} + 2 x - 24\): ¿cuál es la imagen y cómo es el crecimiento?
+ \(\text{Im} = [-25;\ +\infty)\). Decrece en \((-\infty;\ -1)\) y crece en \((-1;\ +\infty)\).
- \(\text{Im} = (-\infty;\ -25]\). Crece en \((-\infty;\ -1)\) y decrece en \((-1;\ +\infty)\).
- \(\text{Im} = [-25;\ +\infty)\). Crece en \((-\infty;\ -1)\) y decrece en \((-1;\ +\infty)\).
- \(\text{Im} = (-\infty;\ -25]\). Decrece en \((-\infty;\ -1)\) y crece en \((-1;\ +\infty)\).
= Como \(a = 1\), la parábola abre hacia arriba y el vértice es \((-1;\ -25)\).
? Para \(f(x) = x^{2} + 2 x - 24\): ¿cuáles son los conjuntos de positividad y de negatividad?
+ \(C^+ = (-\infty;\ -6) \cup (4;\ +\infty)\) y \(C^- = (-6;\ 4)\)
- \(C^+ = (-6;\ 4)\) y \(C^- = (-\infty;\ -6) \cup (4;\ +\infty)\)
- \(C^+ = (-1;\ +\infty)\) y \(C^- = (-\infty;\ -1)\)
- \(C^+ = (-\infty;\ -4) \cup (6;\ +\infty)\) y \(C^- = (-4;\ 6)\)
= Las raíces son \(-6\) y \(4\) y la parábola abre hacia arriba.
? Para \(f(x) = x^{2} + 2 x - 24\): ¿cuáles son la forma canónica y la factorizada?
+ Canónica \((x + 1)^{2} - 25\); factorizada \((x + 6)(x - 4)\)
- Canónica \((x - 1)^{2} - 25\); factorizada \((x - 6)(x + 4)\)
- Canónica \((x + 1)^{2} + 25\); factorizada \((x + 6)(x - 4)\)
- Canónica \((x + 1)^{2} - 25\); factorizada \((x - 6)(x + 4)\)
= Canónica con el vértice \((-1;\ -25)\); factorizada con las raíces \(-6\) y \(4\). {poly:1;-6:1,4:1}
? Una pelota se lanza hacia arriba desde una terraza y su altura es \(h(t) = -t^2 + 6t + 16\) (\(t\) en segundos, \(h\) en metros). ¿Cuál es la altura máxima y en qué momento la alcanza?
+ Altura máxima de 25 m a los 3 s.
- Altura máxima de 3 m a los 25 s.
- Altura máxima de 16 m a los 3 s.
- Altura máxima de -11 m a los -3 s.
= El máximo está en el vértice: \(x_v = -\frac{6}{2\cdot(-1)} = 3\) y el valor es \(25\).
@ Polinomios
? Con la regla de Ruffini: \((x^{3} - 3 x^{2} - 2 x + 8) : (x + 2)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = x^{2} - 5 x + 8\), \(R = -8\)
- \(C(x) = x^{2} - x - 4\), \(R = 0\)
- \(C(x) = x^{2} - 5 x + 8\), \(R = 8\)
- \(C(x) = x^{3} - 5 x^{2} + 8 x\), \(R = -8\)
= En Ruffini se usa \(-2\). Teorema del resto: \(R = P(-2) = -8\).
? Con la regla de Ruffini: \((x^{4} + 3 x^{3} - 2 x^{2} + x - 6) : (x - 1)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = x^{3} + 4 x^{2} + 2 x + 3\), \(R = -3\)
- \(C(x) = x^{3} + 2 x^{2} - 4 x + 5\), \(R = -11\)
- \(C(x) = x^{3} + 4 x^{2} + 2 x + 3\), \(R = 3\)
- \(C(x) = x^{4} + 4 x^{3} + 2 x^{2} + 3 x\), \(R = -3\)
= En Ruffini se usa \(1\). Teorema del resto: \(R = P(1) = -3\).
? Con la regla de Ruffini: \((x^{3} - 6 x^{2} + 11 x - 6) : (x - 3)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = x^{2} - 3 x + 2\), \(R = 0\)
- \(C(x) = x^{2} - 9 x + 38\), \(R = -120\)
- \(C(x) = x^{2} - 3 x + 2\), \(R = 2\)
- \(C(x) = x^{2} - 3 x + 2\), \(R = 3\)
= En Ruffini se usa \(3\). Teorema del resto: \(R = P(3) = 0\).
? Con la regla de Ruffini: \((- x^{4} - 2 x^{3} + x^{2} + 3 x + 2) : (x + 3)\). ¿Cuál es el cociente y el resto?
+ \(C(x) = - x^{3} + x^{2} - 2 x + 9\), \(R = -25\)
- \(C(x) = - x^{3} - 5 x^{2} - 14 x - 39\), \(R = -115\)
- \(C(x) = - x^{3} + x^{2} - 2 x + 9\), \(R = 25\)
- \(C(x) = - x^{4} + x^{3} - 2 x^{2} + 9 x\), \(R = -25\)
= En Ruffini se usa \(-3\). Teorema del resto: \(R = P(-3) = -25\).
? Resolvé: \((x + 1)^2 - (x^3 + x^2 - 4x - 4) : (x + 2) + 4\cdot(x^2 - 2x)\)
+ \(4 x^{2} - 5 x + 3\)
- \(4 x^{2} - 7 x + 3\)
- \(4 x^{2} - 7 x - 1\)
- \(4 x^{2} - 3 x + 3\)
= Primero se resuelven la potencia, la división (con Ruffini) y la multiplicación; después se suman y restan los términos semejantes.
? Resolvé: \((x - 3)^3 + (x^3 - 3x^2 - 4x + 12) : (x - 2) - x\cdot(x - 6)\)
+ \(x^{3} - 9 x^{2} + 32 x - 33\)
- \(x^{3} + 5 x - 33\)
- \(x^{3} - 9 x^{2} + 20 x - 33\)
- \(x^{3} - 9 x^{2} + 34 x - 33\)
= Primero se resuelven la potencia, la división (con Ruffini) y la multiplicación; después se suman y restan los términos semejantes.
? Resolvé: \(4x\cdot(x^2 - x + 3) - (x^3 - x^2 - 8x + 12) : (x - 2) + (x + 2)^2\)
+ \(4 x^{3} - 4 x^{2} + 15 x + 10\)
- \(4 x^{3} - 4 x^{2} + 11 x + 10\)
- \(4 x^{3} - 4 x^{2} + 17 x - 2\)
- \(4 x^{3} - 4 x^{2} + 17 x + 10\)
= Primero se resuelven la potencia, la división (con Ruffini) y la multiplicación; después se suman y restan los términos semejantes.
@ Raíces de un polinomio
? ¿Cuál de los gráficos corresponde a \(f(x) = -(x + 1)(x - 2)^{2}(x + 4)\)?
+ {poly:-1;-1:1,2:2,-4:1}
- {poly:1;-1:1,2:2,-4:1}
- {poly:-1;-1:2,2:1,-4:1}
- {poly:-1;-1:1,2:1,-4:2}
= \(x = -4\): mult. 1, corta; \(x = -1\): mult. 1, corta; \(x = 2\): mult. 2, toca.
? ¿Cuál de los gráficos representa a \(h(x) = x^{4}(x + 2)(x - 2)^{3}(x - 5)^{2}\)?
+ {poly:1;0:4,-2:1,2:3,5:2}
- {poly:1;0:3,-2:2,2:4,5:1}
- {poly:-1;0:4,-2:1,2:3,5:2}
- {poly:1;0:4,2:1,-2:3,-5:2}
= \(x = -2\): mult. 1, corta; \(x = 0\): mult. 4, toca; \(x = 2\): mult. 3, corta; \(x = 5\): mult. 2, toca.
? Dada \(g(x) = (x + 5)^{2}x(x - 2)\), ¿cuáles son sus raíces con su multiplicidad?
+ \(x = -5\) (mult. 2); \(x = 0\) (mult. 1); \(x = 2\) (mult. 1)
- \(x = -2\) (mult. 1); \(x = 0\) (mult. 1); \(x = 5\) (mult. 2)
- \(x = -5\) (mult. 1); \(x = 0\) (mult. 1); \(x = 2\) (mult. 1)
- \(x = -5\) (mult. 1); \(x = 0\) (mult. 2); \(x = 2\) (mult. 2)
= \(x = -5\): mult. 2, toca; \(x = 0\): mult. 1, corta; \(x = 2\): mult. 1, corta. {poly:1;-5:2,0:1,2:1}
? Para la misma \(g(x) = (x + 5)^{2}x(x - 2)\): ¿cuál es su grado y cómo se comporta en los extremos?
+ Grado 4: los dos extremos van hacia \(+\infty\).
- Grado 3: el extremo izquierdo va hacia \(-\infty\) y el derecho hacia \(+\infty\).
- Grado 4: los dos extremos van hacia \(-\infty\).
- Grado 5: el extremo izquierdo va hacia \(-\infty\) y el derecho hacia \(+\infty\).
= El grado es la suma de las multiplicidades y el coeficiente principal es positivo. Corta o toca en cada raíz según su multiplicidad.
? Hay que inventar una función que cumpla: grado 8; exactamente 3 raíces reales distintas; al menos una de multiplicidad par mayor que 2 y al menos una de multiplicidad 1. ¿Cuál de estas funciones cumple **todas** las condiciones?
+ \(h(x) = (x + 3)x^{4}(x - 2)^{3}\)
- \(h(x) = (x + 3)x^{4}(x - 2)^{2}\)
- \(h(x) = (x + 3)^{2}x^{3}(x - 2)^{3}\)
- \(h(x) = (x + 3)x^{2}(x - 2)^{5}\)
= \((x + 3)x^{4}(x - 2)^{3}\): grado 8, 3 raíces distintas, multiplicidades 1, 4, 3. Cada una de las otras falla en alguna condición. {poly:1;-3:1,0:4,2:3}
% i1 | Evaluación integradora 1
@ Sistema de ecuaciones
? Resolvé por el método que prefieras (sustitución, igualación o sumas y restas): \(\begin{cases} 3x + 2y = 4 \\ x - 4y = 6 \end{cases}\)
+ \((2;\ -1)\)
- \((-1;\ 2)\)
- \((-2;\ -1)\)
- \((2;\ 1)\)
= Verificación: \(3\cdot(2) + 2\cdot(-1) = 4\) y \(1\cdot(2) - 4\cdot(-1) = 6\). ✓
? Para graficar el mismo sistema, se despeja \(y\) en cada ecuación. ¿Qué rectas quedan?
+ \(y = - \frac{3}{2}x + 2\) e \(y = \frac{1}{4}x - \frac{3}{2}\)
- \(y = \frac{3}{2}x + 2\) e \(y = - \frac{1}{4}x - \frac{3}{2}\)
- \(y = - \frac{3}{2}x - 2\) e \(y = \frac{1}{4}x + \frac{3}{2}\)
- \(y = \frac{3}{2}x - 2\) e \(y = \frac{1}{4}x - \frac{3}{2}\)
= Las dos rectas se cortan en la solución del sistema, \((2;\ -1)\). {plot:x -3..7 y -9..7 | 0:fn -3/2,2 | 0:fn 1/4,-3/2 #2e8b57 | 0:pt 2,-1 (2; -1)}
@ Función cuadrática
? Dada \(f(x) = x^{2} - 2x - 15\), ¿cuáles son sus raíces?
+ \(x_1 = -3\) y \(x_2 = 5\)
- \(x_1 = -5\) y \(x_2 = 3\)
- \(x_1 = -4\) y \(x_2 = 4\)
- \(x_1 = -1\) y \(x_2 = 7\)
= Con la fórmula resolvente: \(x = \frac{2 \pm \sqrt{64}}{2}\).
? Dada \(f(x) = x^{2} - 2x - 15\), ¿cuál es su vértice?
+ \(V = (1;\ -16)\)
- \(V = (-1;\ -16)\)
- \(V = (-16;\ 1)\)
- \(V = (1;\ -15)\)
= \(x_v = \frac{-3 + 5}{2} = 1\) (el promedio de las raíces) e \(y_v = f(1) = -16\).
? Dada \(f(x) = x^{2} - 2x - 15\), ¿cuál es su forma canónica?
+ \(f(x) = (x - 1)^2 - 16\)
- \(f(x) = (x + 1)^2 - 16\)
- \(f(x) = (x - 1)^2 + 16\)
- \(f(x) = -(x - 1)^2 - 16\)
= Forma canónica: \(a\,(x - x_v)^2 + y_v\).
? Dada \(f(x) = x^{2} - 2x - 15\), ¿cuál es su forma factorizada?
+ \(f(x) = (x + 3)(x - 5)\)
- \(f(x) = (x - 3)(x + 5)\)
- \(f(x) = -(x + 3)(x - 5)\)
- \(f(x) = (x + 3)(x + 5)\)
= Forma factorizada: \(a\,(x - x_1)(x - x_2)\).
? Dada \(f(x) = x^{2} - 2x - 15\), ¿cuál es su gráfico?
+ {plot:x -4..6 y -17..10 | 0:fn 1,-2,-15 | 0:pt -3,0 (-3; 0) | 0:pt 5,0 (5; 0) | 0:pt 1,-16 V(1; -16)}
- {plot:x -4..6 y -10..17 | 0:fn -1,2,15 | 0:pt -3,0 (-3; 0) | 0:pt 5,0 (5; 0) | 0:pt 1,16 V(1; 16)}
- {plot:x -6..4 y -17..10 | 0:fn 1,2,-15 | 0:pt -5,0 (-5; 0) | 0:pt 3,0 (3; 0) | 0:pt -1,-16 V(-1; -16)}
- {plot:x -6..4 y -10..17 | 0:fn -1,-2,15 | 0:pt -5,0 (-5; 0) | 0:pt 3,0 (3; 0) | 0:pt -1,16 V(-1; 16)}
= Abre hacia arriba (\(a = 1\)), corta al eje \(x\) en \(-3\) y en \(5\), y su vértice es \((1;\ -16)\). La ordenada al origen es \(-15\).
@ Ecuación de segundo grado
? En la ecuación \(2x\,(x + 4) = (x + 2)^2 + 17\), al desarrollar y pasar todo a un solo miembro, ¿qué ecuación queda?
+ \(x^{2} + 4x - 21 = 0\)
- \(x^{2} + 8x - 21 = 0\)
- \(x^{2} + 4x + 13 = 0\)
- \(x^{2} - 21 = 0\)
= Se desarrolla \(2x\,(x + 4) = 2x^{2} + 8x\) y \((x + 2)^2 = x^{2} + 4x + 4\). ¡Ojo! \((a + b)^2 \neq a^2 + b^2\).
? ¿Cuáles son las soluciones de \(2x\,(x + 4) = (x + 2)^2 + 17\)?
+ \(x_1 = -7\) y \(x_2 = 3\)
- \(x_1 = -3\) y \(x_2 = 7\)
- \(x_1 = -7\) y \(x_2 = -3\)
- \(x_1 = -6\) y \(x_2 = 4\)
= Queda \(x^{2} + 4x - 21 = 0\). Con la fórmula resolvente: \(x_1 = -7\) y \(x_2 = 3\).
@ Operación combinada con polinomios
? En \(\Big[(x^{2} + 3x - 2) + (2x^{2} - x + 1)\Big]\cdot(x - 2) - (x^{3} + x^{2} - 10x + 8) : (x - 2)\), ¿cuánto da lo que está entre corchetes?
+ \(3x^{2} + 2x - 1\)
- \(- x^{2} + 4x - 3\)
- \(3x^{2} + 4x - 1\)
- \(3x^{2} + 2x - 3\)
= Se suman (o restan) los términos semejantes.
? ¿Cuánto da \((3x^{2} + 2x - 1)\cdot(x - 2)\)?
+ \(3x^{3} - 4x^{2} - 5x + 2\)
- \(3x^{3} + 8x^{2} + 3x - 2\)
- \(3x^{3} - 4x^{2} - x + 2\)
- \(3x^{3} + 2x^{2} - x\)
= Se aplica la propiedad distributiva (cada término por cada término) y se juntan los términos semejantes.
? Con la regla de Ruffini: \((x^{3} + x^{2} - 10x + 8) : (x - 2)\). ¿Cuál es el cociente?
+ \(x^{2} + 3x - 4\)
- \(x^{2} - x - 8\)
- \(x^{3} + 3x^{2} - 4x\)
- \(x^{2} + 5x - 4\)
= En Ruffini se usa \(2\). {ruf:1,1,-10,8;2}
? ¿Cuál es el resultado final de \(\Big[(x^{2} + 3x - 2) + (2x^{2} - x + 1)\Big]\cdot(x - 2) - (x^{3} + x^{2} - 10x + 8) : (x - 2)\)?
+ \(3x^{3} - 5x^{2} - 8x + 6\)
- \(3x^{3} - 3x^{2} - 2x - 2\)
- \(2x^{3} - 5x^{2} + 5x - 6\)
- \(- x^{3} + 5x^{2} - 14x + 10\)
= \((3x^{3} - 4x^{2} - 5x + 2) - (x^{2} + 3x - 4) = 3x^{3} - 5x^{2} - 8x + 6\). ¡Ojo! Se usa el cociente de Ruffini, no el dividendo.
@ Raíces de funciones polinómicas
? ¿Cuál o cuáles de los siguientes gráficos pueden representar una función polinómica de grado 4? {poly:1;-3:1,-1:1,2:1,4:1;Opción a} {poly:1;-2:1,0:1,1:1,3:1,5:1;Opción b} {poly:1;-4:1,-3:1,-1:1,1:1,2:1,4:1;Opción c} {poly:1;-1:4;Opción d}
+ Las opciones a) y d)
- Las opciones a) y b)
- Las opciones a) y c)
- Las opciones a), b) y d)
= a) tiene 4 raíces simples (\(-3\), \(-1\), \(2\) y \(4\)): 1 + 1 + 1 + 1 = 4. d) tiene una sola raíz, \(x = -1\), de multiplicidad 4 (toca el eje sin cruzarlo) y los dos extremos van para el mismo lado. b) es de grado impar (los extremos van en sentidos opuestos) y c) tiene 6 raíces simples: demasiadas para grado 4.
? En la misma pregunta, ¿por qué la opción b) no puede ser de grado 4?
+ Porque sus extremos van en sentidos opuestos, y eso pasa solo cuando el grado es impar.
- Porque corta al eje \(x\) en lugar de tocarlo.
- Porque pasa por el origen de coordenadas.
- Porque tiene menos de 4 raíces.
= b) corta al eje en 5 raíces simples (\(-2\), \(0\), \(1\), \(3\) y \(5\)): es de grado 5. En grado par los dos extremos van para el mismo lado.
% i2 | Evaluación integradora 2
@ Sistema de ecuaciones
? Resolvé por el método que prefieras (sustitución, igualación o sumas y restas): \(\begin{cases} 2x + 3y = 7 \\ 5x - y = -8 \end{cases}\)
+ \((-1;\ 3)\)
- \((3;\ -1)\)
- \((1;\ 3)\)
- \((-1;\ -3)\)
= Verificación: \(2\cdot(-1) + 3\cdot(3) = 7\) y \(5\cdot(-1) - 1\cdot(3) = -8\). ✓
? Para graficar el mismo sistema, se despeja \(y\) en cada ecuación. ¿Qué rectas quedan?
+ \(y = - \frac{2}{3}x + \frac{7}{3}\) e \(y = 5x + 8\)
- \(y = \frac{2}{3}x + \frac{7}{3}\) e \(y = -5x + 8\)
- \(y = - \frac{2}{3}x - \frac{7}{3}\) e \(y = 5x - 8\)
- \(y = \frac{2}{3}x - \frac{7}{3}\) e \(y = 5x + 8\)
= Las dos rectas se cortan en la solución del sistema, \((-1;\ 3)\). {plot:x -6..4 y -6..12 | 0:fn -2/3,7/3 | 0:fn 5,8 #2e8b57 | 0:pt -1,3 (-1; 3)}
@ Función cuadrática
? Dada \(f(x) = - x^{2} + 2x + 8\), ¿cuáles son sus raíces?
+ \(x_1 = -2\) y \(x_2 = 4\)
- \(x_1 = -4\) y \(x_2 = 2\)
- \(x_1 = -3\) y \(x_2 = 3\)
- \(x_1 = 0\) y \(x_2 = 6\)
= Con la fórmula resolvente: \(x = \frac{-2 \pm \sqrt{36}}{-2}\).
? Dada \(f(x) = - x^{2} + 2x + 8\), ¿cuál es su vértice?
+ \(V = (1;\ 9)\)
- \(V = (-1;\ 9)\)
- \(V = (9;\ 1)\)
- \(V = (1;\ 8)\)
= \(x_v = \frac{-2 + 4}{2} = 1\) (el promedio de las raíces) e \(y_v = f(1) = 9\).
? Dada \(f(x) = - x^{2} + 2x + 8\), ¿cuál es su forma canónica?
+ \(f(x) = -(x - 1)^2 + 9\)
- \(f(x) = -(x + 1)^2 + 9\)
- \(f(x) = -(x - 1)^2 - 9\)
- \(f(x) = (x - 1)^2 + 9\)
= Forma canónica: \(a\,(x - x_v)^2 + y_v\).
? Dada \(f(x) = - x^{2} + 2x + 8\), ¿cuál es su forma factorizada?
+ \(f(x) = -(x + 2)(x - 4)\)
- \(f(x) = -(x - 2)(x + 4)\)
- \(f(x) = (x + 2)(x - 4)\)
- \(f(x) = -(x + 2)(x + 4)\)
= Forma factorizada: \(a\,(x - x_1)(x - x_2)\).
? Dada \(f(x) = - x^{2} + 2x + 8\), ¿cuál es su gráfico?
+ {plot:x -4..6 y -17..10 | 0:fn -1,2,8 | 0:pt -2,0 (-2; 0) | 0:pt 4,0 (4; 0) | 0:pt 1,9 V(1; 9)}
- {plot:x -4..6 y -10..17 | 0:fn 1,-2,-8 | 0:pt -2,0 (-2; 0) | 0:pt 4,0 (4; 0) | 0:pt 1,-9 V(1; -9)}
- {plot:x -6..4 y -17..10 | 0:fn -1,-2,8 | 0:pt -4,0 (-4; 0) | 0:pt 2,0 (2; 0) | 0:pt -1,9 V(-1; 9)}
- {plot:x -6..4 y -10..17 | 0:fn 1,2,-8 | 0:pt -4,0 (-4; 0) | 0:pt 2,0 (2; 0) | 0:pt -1,-9 V(-1; -9)}
= Abre hacia abajo (\(a = -1\)), corta al eje \(x\) en \(-2\) y en \(4\), y su vértice es \((1;\ 9)\). La ordenada al origen es \(8\).
@ Ecuación de segundo grado
? En la ecuación \(3x\,(x + 6) = (x + 5)^2 - 15\), al desarrollar y pasar todo a un solo miembro, ¿qué ecuación queda?
+ \(2x^{2} + 8x - 10 = 0\)
- \(2x^{2} + 18x - 10 = 0\)
- \(2x^{2} + 8x - 40 = 0\)
- \(2x^{2} - 4x - 10 = 0\)
= Se desarrolla \(3x\,(x + 6) = 3x^{2} + 18x\) y \((x + 5)^2 = x^{2} + 10x + 25\). ¡Ojo! \((a + b)^2 \neq a^2 + b^2\).
? ¿Cuáles son las soluciones de \(3x\,(x + 6) = (x + 5)^2 - 15\)?
+ \(x_1 = -5\) y \(x_2 = 1\)
- \(x_1 = -1\) y \(x_2 = 5\)
- \(x_1 = -5\) y \(x_2 = -1\)
- \(x_1 = -4\) y \(x_2 = 2\)
= Queda \(2x^{2} + 8x - 10 = 0\), o sea \(x^{2} + 4x - 5 = 0\). Con la fórmula resolvente: \(x_1 = -5\) y \(x_2 = 1\).
@ Operación combinada con polinomios
? En \(\Big[(4x^{2} - x + 3) - (x^{2} + 2x - 1)\Big]\cdot(x + 1) + (x^{3} + 2x^{2} - 5x - 6) : (x + 3)\), ¿cuánto da lo que está entre corchetes?
+ \(3x^{2} - 3x + 4\)
- \(5x^{2} + x + 2\)
- \(3x^{2} - x + 4\)
- \(3x^{2} - 3x + 2\)
= Se suman (o restan) los términos semejantes. Cuando hay un signo menos delante del paréntesis, cambian todos los signos de adentro.
? ¿Cuánto da \((3x^{2} - 3x + 4)\cdot(x + 1)\)?
+ \(3x^{3} + x + 4\)
- \(3x^{3} - 6x^{2} + 7x - 4\)
- \(3x^{3} + 5x + 4\)
- \(3x^{3} - 3x^{2} + 4x\)
= Se aplica la propiedad distributiva (cada término por cada término) y se juntan los términos semejantes.
? Con la regla de Ruffini: \((x^{3} + 2x^{2} - 5x - 6) : (x + 3)\). ¿Cuál es el cociente?
+ \(x^{2} - x - 2\)
- \(x^{2} + 5x + 10\)
- \(x^{3} - x^{2} - 2x\)
- \(x^{2} + x - 2\)
= En Ruffini se usa \(-3\). {ruf:1,2,-5,-6;-3}
? ¿Cuál es el resultado final de \(\Big[(4x^{2} - x + 3) - (x^{2} + 2x - 1)\Big]\cdot(x + 1) + (x^{3} + 2x^{2} - 5x - 6) : (x + 3)\)?
+ \(3x^{3} + x^{2} + 2\)
- \(3x^{3} - x^{2} + 2x + 6\)
- \(4x^{3} + 2x^{2} - 4x - 2\)
- \(5x^{3} + 7x^{2} + 2x\)
= \((3x^{3} + x + 4) + (x^{2} - x - 2) = 3x^{3} + x^{2} + 2\). ¡Ojo! Se usa el cociente de Ruffini, no el dividendo.
@ Raíces de funciones polinómicas
? ¿Cuál o cuáles de los siguientes gráficos pueden representar una función polinómica de grado 4? {poly:1;-5:1,-3:1,-1:1,1:1,2:1,4:1;Opción a} {poly:1;-2:1,0:1,2:1,3:1;Opción b} {poly:-1;-3:1,0:1,3:1;Opción c} {poly:1;-1:2,3:2;Opción d}
+ Las opciones b) y d)
- Las opciones a) y b)
- Las opciones a) y c)
- Las opciones a), b) y d)
= b) tiene 4 raíces simples (\(-2\), \(0\), \(2\) y \(3\)). d) tiene dos raíces dobles, \(-1\) y \(3\) (toca el eje en las dos): 2 + 2 = 4. a) tiene 6 raíces simples (demasiadas para grado 4) y c) es de grado impar (los extremos van en sentidos opuestos).
? En la misma pregunta, ¿por qué la opción a) no puede ser de grado 4?
+ Porque corta al eje \(x\) en 6 puntos: tiene más raíces (y más giros) de las que puede tener una función de grado 4.
- Porque sus extremos van en sentidos opuestos.
- Porque no pasa por el origen de coordenadas.
- Porque toca al eje \(x\) sin cruzarlo.
= Una función de grado 4 tiene como máximo 4 raíces. a) tiene 6 raíces simples, así que su grado es por lo menos 6.
% i3 | Evaluación integradora 3
@ Sistema de ecuaciones
? Resolvé por el método que prefieras (sustitución, igualación o sumas y restas): \(\begin{cases} x + 2y = -1 \\ 4x - 3y = 18 \end{cases}\)
+ \((3;\ -2)\)
- \((-2;\ 3)\)
- \((-3;\ -2)\)
- \((3;\ 2)\)
= Verificación: \(1\cdot(3) + 2\cdot(-2) = -1\) y \(4\cdot(3) - 3\cdot(-2) = 18\). ✓
? Para graficar el mismo sistema, se despeja \(y\) en cada ecuación. ¿Qué rectas quedan?
+ \(y = - \frac{1}{2}x - \frac{1}{2}\) e \(y = \frac{4}{3}x - 6\)
- \(y = \frac{1}{2}x - \frac{1}{2}\) e \(y = - \frac{4}{3}x - 6\)
- \(y = - \frac{1}{2}x + \frac{1}{2}\) e \(y = \frac{4}{3}x + 6\)
- \(y = \frac{1}{2}x + \frac{1}{2}\) e \(y = \frac{4}{3}x - 6\)
= Las dos rectas se cortan en la solución del sistema, \((3;\ -2)\). {plot:x -2..8 y -9..5 | 0:fn -1/2,-1/2 | 0:fn 4/3,-6 #2e8b57 | 0:pt 3,-2 (3; -2)}
@ Función cuadrática
? Dada \(f(x) = x^{2} + 4x - 12\), ¿cuáles son sus raíces?
+ \(x_1 = -6\) y \(x_2 = 2\)
- \(x_1 = -2\) y \(x_2 = 6\)
- \(x_1 = -7\) y \(x_2 = 1\)
- \(x_1 = -4\) y \(x_2 = 4\)
= Con la fórmula resolvente: \(x = \frac{-4 \pm \sqrt{64}}{2}\).
? Dada \(f(x) = x^{2} + 4x - 12\), ¿cuál es su vértice?
+ \(V = (-2;\ -16)\)
- \(V = (2;\ -16)\)
- \(V = (-16;\ -2)\)
- \(V = (-2;\ -12)\)
= \(x_v = \frac{-6 + 2}{2} = -2\) (el promedio de las raíces) e \(y_v = f(-2) = -16\).
? Dada \(f(x) = x^{2} + 4x - 12\), ¿cuál es su forma canónica?
+ \(f(x) = (x + 2)^2 - 16\)
- \(f(x) = (x - 2)^2 - 16\)
- \(f(x) = (x + 2)^2 + 16\)
- \(f(x) = -(x + 2)^2 - 16\)
= Forma canónica: \(a\,(x - x_v)^2 + y_v\).
? Dada \(f(x) = x^{2} + 4x - 12\), ¿cuál es su forma factorizada?
+ \(f(x) = (x + 6)(x - 2)\)
- \(f(x) = (x - 6)(x + 2)\)
- \(f(x) = -(x + 6)(x - 2)\)
- \(f(x) = (x + 6)(x + 2)\)
= Forma factorizada: \(a\,(x - x_1)(x - x_2)\).
? Dada \(f(x) = x^{2} + 4x - 12\), ¿cuál es su gráfico?
+ {plot:x -7..3 y -17..10 | 0:fn 1,4,-12 | 0:pt -6,0 (-6; 0) | 0:pt 2,0 (2; 0) | 0:pt -2,-16 V(-2; -16)}
- {plot:x -7..3 y -10..17 | 0:fn -1,-4,12 | 0:pt -6,0 (-6; 0) | 0:pt 2,0 (2; 0) | 0:pt -2,16 V(-2; 16)}
- {plot:x -3..7 y -17..10 | 0:fn 1,-4,-12 | 0:pt -2,0 (-2; 0) | 0:pt 6,0 (6; 0) | 0:pt 2,-16 V(2; -16)}
- {plot:x -3..7 y -10..17 | 0:fn -1,4,12 | 0:pt -2,0 (-2; 0) | 0:pt 6,0 (6; 0) | 0:pt 2,16 V(2; 16)}
= Abre hacia arriba (\(a = 1\)), corta al eje \(x\) en \(-6\) y en \(2\), y su vértice es \((-2;\ -16)\). La ordenada al origen es \(-12\).
@ Ecuación de segundo grado
? En la ecuación \(2x\,(x - 2) = (x - 1)^2 + 7\), al desarrollar y pasar todo a un solo miembro, ¿qué ecuación queda?
+ \(x^{2} - 2x - 8 = 0\)
- \(x^{2} - 4x - 8 = 0\)
- \(x^{2} - 2x + 6 = 0\)
- \(x^{2} - 8 = 0\)
= Se desarrolla \(2x\,(x - 2) = 2x^{2} - 4x\) y \((x - 1)^2 = x^{2} - 2x + 1\). ¡Ojo! \((a + b)^2 \neq a^2 + b^2\).
? ¿Cuáles son las soluciones de \(2x\,(x - 2) = (x - 1)^2 + 7\)?
+ \(x_1 = -2\) y \(x_2 = 4\)
- \(x_1 = -4\) y \(x_2 = 2\)
- \(x_1 = -2\) y \(x_2 = -4\)
- \(x_1 = -1\) y \(x_2 = 5\)
= Queda \(x^{2} - 2x - 8 = 0\). Con la fórmula resolvente: \(x_1 = -2\) y \(x_2 = 4\).
@ Operación combinada con polinomios
? En \(\Big[(x^{2} - 4x + 2) + (x^{2} + x - 3)\Big]\cdot(x - 3) - (x^{3} + 3x^{2} - 4x - 12) : (x + 2)\), ¿cuánto da lo que está entre corchetes?
+ \(2x^{2} - 3x - 1\)
- \(- 5x + 5\)
- \(2x^{2} - x - 1\)
- \(2x^{2} - 3x - 3\)
= Se suman (o restan) los términos semejantes.
? ¿Cuánto da \((2x^{2} - 3x - 1)\cdot(x - 3)\)?
+ \(2x^{3} - 9x^{2} + 8x + 3\)
- \(2x^{3} + 3x^{2} - 10x - 3\)
- \(2x^{3} - 9x^{2} + 12x + 3\)
- \(2x^{3} - 3x^{2} - x\)
= Se aplica la propiedad distributiva (cada término por cada término) y se juntan los términos semejantes.
? Con la regla de Ruffini: \((x^{3} + 3x^{2} - 4x - 12) : (x + 2)\). ¿Cuál es el cociente?
+ \(x^{2} + x - 6\)
- \(x^{2} + 5x + 6\)
- \(x^{3} + x^{2} - 6x\)
- \(x^{2} + 3x - 6\)
= En Ruffini se usa \(-2\). {ruf:1,3,-4,-12;-2}
? ¿Cuál es el resultado final de \(\Big[(x^{2} - 4x + 2) + (x^{2} + x - 3)\Big]\cdot(x - 3) - (x^{3} + 3x^{2} - 4x - 12) : (x + 2)\)?
+ \(2x^{3} - 10x^{2} + 7x + 9\)
- \(2x^{3} - 8x^{2} + 9x - 3\)
- \(x^{3} - 12x^{2} + 12x + 15\)
- \(- 6x^{2} + 19x - 9\)
= \((2x^{3} - 9x^{2} + 8x + 3) - (x^{2} + x - 6) = 2x^{3} - 10x^{2} + 7x + 9\). ¡Ojo! Se usa el cociente de Ruffini, no el dividendo.
@ Raíces de funciones polinómicas
? ¿Cuál o cuáles de los siguientes gráficos pueden representar una función polinómica de grado 4? {poly:-1;-3:1,-1:1,1:1,4:1;Opción a} {poly:1;-2:3,2:1,4:1;Opción b} {poly:1;-4:1,-2:1,0:1,1:1,3:1,5:1;Opción c} {poly:1;-3:1,1:2,4:1;Opción d}
+ Las opciones a) y d)
- Las opciones a) y b)
- Las opciones a) y c)
- Las opciones a), b) y d)
= a) tiene 4 raíces simples (\(-3\), \(-1\), \(1\) y \(4\)); como el coeficiente principal es negativo, los dos extremos van hacia abajo, pero siguen yendo para el mismo lado. d) corta en \(-3\) y en \(4\) y toca en \(1\) (raíz doble): 1 + 2 + 1 = 4. b) es de grado impar (extremos en sentidos opuestos) y c) tiene 6 raíces simples.
? En la misma pregunta, ¿qué le pasa a la opción d) en \(x = 1\)?
+ Toca el eje sin cruzarlo: \(x = 1\) es una raíz de multiplicidad par (doble).
- Corta el eje: \(x = 1\) es una raíz simple.
- Toca el eje: \(x = 1\) es una raíz de multiplicidad 3.
- No es una raíz, porque la curva no cruza el eje.
= Una raíz de multiplicidad par (2, 4, …) toca el eje sin cruzarlo. Por eso d) suma 1 + 2 + 1 = 4.
`;
