// Contenido de "Aprendé y practicá" de 4.º año (formato explicado en notes.js)
window.AP4=String.raw`
# lin | Unidad 1 | Función lineal
> Para repasar y practicar cómo **hallar la ecuación de una recta** en distintos casos (dado un punto y la pendiente, dados dos puntos, rectas paralelas y perpendiculares), cómo hallar su raíz y cómo graficarla. Cada tema tiene una explicación paso a paso, ejemplos resueltos y ejercicios con sus soluciones, para que puedas autocorregirte.
## Elementos de la recta
T: Toda recta (que no sea vertical) se puede escribir de la forma \(y = mx + b\).
R: \(m\): pendiente :: indica la inclinación de la recta: cuánto sube o baja \(y\) por cada unidad que avanza \(x\).
R: \(b\): ordenada al origen :: es el valor de \(y\) cuando \(x = 0\), es decir, dónde la recta corta al eje \(y\).
H: Fórmulas que vamos a usar
R: Pendiente a partir de dos puntos :: \(m = \frac{y_2 - y_1}{x_2 - x_1}\)
R: Ecuación conociendo un punto y la pendiente :: \(y - y_1 = m\,(x - x_1)\), y después se despeja \(y\).
R: Rectas paralelas :: tienen la **misma pendiente**: \(m_1 = m_2\).
R: Rectas perpendiculares :: sus pendientes son **inversas y de signo opuesto**: \(m_2 = -\frac{1}{m_1}\).
R: Raíz (o cero) de la recta :: es el valor de \(x\) para el cual \(y = 0\): \(mx + b = 0 \Rightarrow x = -\frac{b}{m}\).
## Ecuación dado un punto y la pendiente
E: Hallar la recta con pendiente \(m = 2\) que pasa por \((1;\ 3)\)
P: Reemplazamos en \(y - y_1 = m\,(x - x_1)\): \(y - 3 = 2\,(x - 1)\)
P: Aplicamos la propiedad distributiva: \(y - 3 = 2x - 2\)
P: Despejamos \(y\): \(y = 2x - 2 + 3\)
A: \(y = 2x + 1\)
X: Hallen la ecuación de la recta en cada caso.
I: Pendiente \(m = 3\), pasa por el punto \((-2;\ 1)\). || \(y - 1 = 3\,(x - (-2))\), despejando: \(y = 3x + 7\)
I: Pendiente \(m = -2\), pasa por el punto \((3;\ -1)\). || \(y - (-1) = -2\,(x - 3)\), despejando: \(y = -2x + 5\)
I: Pendiente \(m = 4\), pasa por el punto \((1;\ -3)\). || \(y - (-3) = 4\,(x - 1)\), despejando: \(y = 4x - 7\)
I: Pendiente \(m = -1\), pasa por el punto \((-4;\ 2)\). || \(y - 2 = -1\,(x - (-4))\), despejando: \(y = -x - 2\)
I: Pendiente \(m = \frac{1}{2}\), pasa por el punto \((4;\ 5)\). || \(y - 5 = \frac{1}{2}\,(x - 4)\), despejando: \(y = \frac{1}{2}x + 3\)
I: Pendiente \(m = -3\), pasa por el punto \((-1;\ -2)\). || \(y - (-2) = -3\,(x - (-1))\), despejando: \(y = -3x - 5\)
## Ecuación dados dos puntos
E: Hallar la recta que pasa por \((2;\ 1)\) y \((4;\ 7)\)
P: Calculamos la pendiente: \(m = \frac{7 - 1}{4 - 2} = \frac{6}{2} = 3\)
P: Usamos uno de los puntos, por ejemplo \((2;\ 1)\): \(y - 1 = 3\,(x - 2)\)
P: Distribuimos y despejamos: \(y - 1 = 3x - 6 \Rightarrow y = 3x - 5\)
A: \(y = 3x - 5\)
X: Hallen la ecuación de la recta que pasa por los dos puntos dados.
I: \((1;\ 2)\) y \((3;\ 8)\) || \(m = \frac{8 - 2}{3 - 1} = 3\). Usando \((1;\ 2)\): \(y - 2 = 3\,(x - 1)\), entonces \(y = 3x - 1\)
I: \((-1;\ 5)\) y \((2;\ -4)\) || \(m = \frac{-4 - 5}{2 - (-1)} = -3\). Usando \((-1;\ 5)\): \(y - 5 = -3\,(x - (-1))\), entonces \(y = -3x + 2\)
I: \((0;\ -3)\) y \((2;\ 1)\) || \(m = \frac{1 - (-3)}{2 - 0} = 2\). Usando \((0;\ -3)\): \(y - (-3) = 2\,(x - 0)\), entonces \(y = 2x - 3\)
I: \((-2;\ 7)\) y \((1;\ -2)\) || \(m = \frac{-2 - 7}{1 - (-2)} = -3\). Usando \((-2;\ 7)\): \(y - 7 = -3\,(x - (-2))\), entonces \(y = -3x + 1\)
I: \((3;\ 1)\) y \((5;\ 2)\) || \(m = \frac{2 - 1}{5 - 3} = \frac{1}{2}\). Usando \((3;\ 1)\): \(y - 1 = \frac{1}{2}\,(x - 3)\), entonces \(y = \frac{1}{2}x - \frac{1}{2}\)
I: \((-4;\ -1)\) y \((-2;\ 5)\) || \(m = \frac{5 - (-1)}{-2 - (-4)} = 3\). Usando \((-4;\ -1)\): \(y - (-1) = 3\,(x - (-4))\), entonces \(y = 3x + 11\)
## Rectas paralelas y perpendiculares
E: Paralela a \(y = 2x - 3\) que pasa por \((-1;\ 4)\)
P: Como es **paralela**, tiene la misma pendiente: \(m = 2\)
P: \(y - 4 = 2\,(x - (-1)) \Rightarrow y - 4 = 2x + 2\)
A: \(y = 2x + 6\)
E: Perpendicular a \(y = \frac{1}{3}x - 2\) que pasa por \((2;\ 1)\)
P: La pendiente de la recta dada es \(\frac{1}{3}\). La perpendicular tiene la pendiente **inversa y de signo opuesto**: \(m = -3\)
P: \(y - 1 = -3\,(x - 2) \Rightarrow y - 1 = -3x + 6\)
A: \(y = -3x + 7\)
X: Hallen la ecuación de la recta pedida en cada caso.
I: Paralela a \(y = 4x + 1\), pasa por \((2;\ 3)\). || Misma pendiente: \(m = 4\). \(y - 3 = 4\,(x - 2)\), entonces \(y = 4x - 5\)
I: Paralela a \(y = -x + 6\), pasa por \((-3;\ -2)\). || Misma pendiente: \(m = -1\). \(y - (-2) = -1\,(x - (-3))\), entonces \(y = -x - 5\)
I: Perpendicular a \(y = 2x - 5\), pasa por \((4;\ 1)\). || Pendiente inversa y de signo opuesto a \(2\): \(m = - \frac{1}{2}\). \(y - 1 = - \frac{1}{2}\,(x - 4)\), entonces \(y = - \frac{1}{2}x + 3\)
I: Perpendicular a \(y = - \frac{2}{5}x + 3\), pasa por \((-2;\ -1)\). || Pendiente inversa y de signo opuesto a \(- \frac{2}{5}\): \(m = \frac{5}{2}\). \(y - (-1) = \frac{5}{2}\,(x - (-2))\), entonces \(y = \frac{5}{2}x + 4\)
I: Paralela a \(y = -3x + 2\), pasa por \((1;\ 4)\). || Misma pendiente: \(m = -3\). \(y - 4 = -3\,(x - 1)\), entonces \(y = -3x + 7\)
I: Perpendicular a \(y = \frac{1}{4}x - 1\), pasa por \((-1;\ 3)\). || Pendiente inversa y de signo opuesto a \(\frac{1}{4}\): \(m = -4\). \(y - 3 = -4\,(x - (-1))\), entonces \(y = -4x - 1\)
I: Perpendicular a \(y = -3x + 5\), pasa por \((3;\ 2)\). || Pendiente inversa y de signo opuesto a \(-3\): \(m = \frac{1}{3}\). \(y - 2 = \frac{1}{3}\,(x - 3)\), entonces \(y = \frac{1}{3}x + 1\)
I: Paralela a \(y = \frac{1}{2}x - 4\), pasa por \((-2;\ 0)\). || Misma pendiente: \(m = \frac{1}{2}\). \(y - 0 = \frac{1}{2}\,(x - (-2))\), entonces \(y = \frac{1}{2}x + 1\)
## Raíz de una recta
T: La **raíz** (o cero) es el punto donde la recta corta al eje \(x\). Se calcula igualando la ecuación a cero y despejando \(x\).
E: Hallar la raíz de \(y = 3x - 5\)
P: Igualamos a cero: \(3x - 5 = 0\)
P: Despejamos: \(3x = 5 \Rightarrow x = \frac{5}{3}\)
A: La raíz es \(x = \frac{5}{3}\): la recta corta al eje \(x\) en \((\frac{5}{3};\ 0)\).
X: Hallen analíticamente la raíz de cada recta.
I: \(y = 3x + 7\) || \(3x + 7 = 0 \Rightarrow 3x = -7 \Rightarrow x = - \frac{7}{3}\)
I: \(y = -2x + 5\) || \(-2x + 5 = 0 \Rightarrow -2x = -5 \Rightarrow x = \frac{5}{2}\)
I: \(y = 3x - 1\) || \(3x - 1 = 0 \Rightarrow 3x = 1 \Rightarrow x = \frac{1}{3}\)
I: \(y = -3x + 2\) || \(-3x + 2 = 0 \Rightarrow -3x = -2 \Rightarrow x = \frac{2}{3}\)
I: \(y = 4x - 5\) || \(4x - 5 = 0 \Rightarrow 4x = 5 \Rightarrow x = \frac{5}{4}\)
I: \(y = -x - 5\) || \(-x - 5 = 0 \Rightarrow -x = 5 \Rightarrow x = -5\)
I: \(y = - \frac{1}{2}x + 3\) || \(- \frac{1}{2}x + 3 = 0 \Rightarrow - \frac{1}{2}x = -3 \Rightarrow x = 6\)
I: \(y = \frac{5}{2}x + 4\) || \(\frac{5}{2}x + 4 = 0 \Rightarrow \frac{5}{2}x = -4 \Rightarrow x = - \frac{8}{5}\)
## Cómo graficar una recta
H: Pasos para graficar
R: 1 :: Si la ecuación no está en la forma \(y = mx + b\), despejar \(y\).
R: 2 :: Marcar primero el punto \((0;\ b)\): la ordenada al origen, donde la recta corta al eje \(y\).
R: 3 :: Desde ese punto, usar la pendiente \(m = \frac{\text{sube o baja}}{\text{avanza}}\) para ubicar un segundo punto.
R: 4 :: Trazar la recta que pasa por esos dos puntos.
R: 5 :: Para comprobar: la recta tiene que cortar al eje \(x\) justo en la raíz calculada.
E: Graficar \(y = 2x + 1\)
P: La ordenada al origen es \(b = 1\): marcamos el punto \((0;\ 1)\).
P: La pendiente es \(m = 2 = \frac{2}{1}\): desde \((0;\ 1)\) avanzamos 1 hacia la derecha y subimos 2, y llegamos a \((1;\ 3)\).
P: Trazamos la recta que pasa por \((0;\ 1)\) y \((1;\ 3)\). Comprobamos: la raíz es \(2x + 1 = 0 \Rightarrow x = -\frac{1}{2}\), y la recta corta al eje \(x\) justo ahí.
G: x -3..3 y -2..5 | 1:pt 0,1 (0; 1) | 2:mv 0,1,1,2 | 2:pt 1,3 | 3:fn 2,1 | 3:pt -1/2,0 raíz
A: Una recta que sube (pendiente positiva), corta al eje \(y\) en 1 y al eje \(x\) en \(-\frac{1}{2}\).
E: Graficar \(y = -\frac{2}{3}x + 2\)
P: La ordenada al origen es \(b = 2\): marcamos el punto \((0;\ 2)\).
P: La pendiente es \(m = -\frac{2}{3}\): desde \((0;\ 2)\) **avanzamos 3** hacia la derecha y **bajamos 2** (porque es negativa), y llegamos a \((3;\ 0)\).
P: Trazamos la recta por los dos puntos. Comprobamos la raíz: \(-\frac{2}{3}x + 2 = 0 \Rightarrow x = 3\) ✓
G: x -2..5 y -2..4 | 1:pt 0,2 (0; 2) | 2:mv 0,2,3,-2 | 2:pt 3,0 | 3:fn -2/3,2 | 3:pt 3,0 raíz
A: Una recta que baja (pendiente negativa), corta al eje \(y\) en 2 y al eje \(x\) en 3.
X: Grafiquen estas rectas en sus carpetas y comprueben que cada una corte al eje \(x\) en su raíz.
I: \(y = 3x - 1\) || Marcamos \((0;\ -1)\); desde ahí avanzamos 1 y subimos 3. Corta al eje \(x\) en \(\frac{1}{3}\). {plot:x -2..3 y -3..4 | 0:pt 0,-1 (0; -1) | 0:mv 0,-1,1,3 | 0:pt 1,2 | 0:fn 3,-1 | 0:pt 1/3,0 raíz}
I: \(y = -2x + 5\) || Marcamos \((0;\ 5)\); desde ahí avanzamos 1 y bajamos 2. Corta al eje \(x\) en \(\frac{5}{2}\). {plot:x -2..5 y -2..7 | 0:pt 0,5 (0; 5) | 0:mv 0,5,1,-2 | 0:pt 1,3 | 0:fn -2,5 | 0:pt 5/2,0 raíz}
I: \(y = \frac{1}{2}x - 2\) || Marcamos \((0;\ -2)\); desde ahí avanzamos 2 y subimos 1. Corta al eje \(x\) en \(4\). {plot:x -2..6 y -4..2 | 0:pt 0,-2 (0; -2) | 0:mv 0,-2,2,1 | 0:pt 2,-1 | 0:fn 1/2,-2 | 0:pt 4,0 raíz}
I: \(y = -x + 3\) || Marcamos \((0;\ 3)\); desde ahí avanzamos 1 y bajamos 1. Corta al eje \(x\) en \(3\). {plot:x -2..5 y -2..5 | 0:pt 0,3 (0; 3) | 0:mv 0,3,1,-1 | 0:pt 1,2 | 0:fn -1,3 | 0:pt 3,0 raíz}
I: \(y = \frac{3}{4}x + 1\) || Marcamos \((0;\ 1)\); desde ahí avanzamos 4 y subimos 3. Corta al eje \(x\) en \(- \frac{4}{3}\). {plot:x -4..6 y -2..6 | 0:pt 0,1 (0; 1) | 0:mv 0,1,4,3 | 0:pt 4,4 | 0:fn 3/4,1 | 0:pt -4/3,0 raíz}
I: \(y = - \frac{1}{3}x + 2\) || Marcamos \((0;\ 2)\); desde ahí avanzamos 3 y bajamos 1. Corta al eje \(x\) en \(6\). {plot:x -2..8 y -2..4 | 0:pt 0,2 (0; 2) | 0:mv 0,2,3,-1 | 0:pt 3,1 | 0:fn -1/3,2 | 0:pt 6,0 raíz}
# sis | Unidad 1 | Sistemas de ecuaciones
> Para repasar y practicar cómo resolver **sistemas de ecuaciones lineales** con dos incógnitas por los tres métodos (sustitución, igualación y suma y resta), cómo plantear problemas y cómo comprobar la solución con el gráfico. Cada tema tiene una explicación paso a paso, ejemplos resueltos y ejercicios con sus soluciones, para que puedas autocorregirte.
## Método de sustitución
T: Se **despeja** una incógnita en una de las ecuaciones y esa expresión se **reemplaza** en la otra. Así queda una ecuación con una sola incógnita.
R: 1 :: Despejar una incógnita en una de las ecuaciones (la más fácil).
R: 2 :: Sustituir esa expresión en la otra ecuación.
R: 3 :: Resolver la ecuación que queda (con una sola incógnita).
R: 4 :: Reemplazar el valor obtenido para hallar la otra incógnita.
R: 5 :: Verificar que los dos valores cumplan las dos ecuaciones.
E: \(\begin{cases} y = 3x - 1 \\ 2x + y = 9 \end{cases}\)
P: La primera ya tiene a \(y\) despejada: la reemplazamos en la segunda: \(2x + (3x - 1) = 9\)
P: \(5x - 1 = 9 \Rightarrow 5x = 10 \Rightarrow x = 2\)
P: Reemplazamos \(x = 2\) en \(y = 3x - 1\): \(y = 3\cdot 2 - 1 = 5\)
P: Verificamos: \(2\cdot 2 + 5 = 9\) ✓
A: \((x;\ y) = (2;\ 5)\)
## Método de igualación
T: Se despeja **la misma incógnita** en las dos ecuaciones y se **igualan** las dos expresiones.
R: 1 :: Despejar la misma incógnita (por ejemplo \(y\)) en ambas ecuaciones.
R: 2 :: Igualar las dos expresiones obtenidas.
R: 3 :: Resolver la ecuación que queda.
R: 4 :: Reemplazar el valor hallado para obtener la otra incógnita.
R: 5 :: Verificar en las dos ecuaciones.
E: \(\begin{cases} y = 2x + 3 \\ y = -x + 9 \end{cases}\)
P: Las dos ya tienen a \(y\) despejada: igualamos: \(2x + 3 = -x + 9\)
P: \(2x + x = 9 - 3 \Rightarrow 3x = 6 \Rightarrow x = 2\)
P: Reemplazamos: \(y = 2\cdot 2 + 3 = 7\). Verificamos: \(-2 + 9 = 7\) ✓
A: \((x;\ y) = (2;\ 7)\)
## Método de suma y resta
T: Se suman (o restan) las dos ecuaciones miembro a miembro para que **una incógnita se cancele**. A veces antes hay que multiplicar una o las dos ecuaciones por un número.
R: 1 :: Si hace falta, multiplicar para que una incógnita quede con el mismo coeficiente (igual o con signo opuesto).
R: 2 :: Sumar (si son opuestos) o restar (si son iguales) las ecuaciones.
R: 3 :: Resolver la ecuación que queda.
R: 4 :: Reemplazar el valor obtenido en una de las ecuaciones originales.
R: 5 :: Verificar en las dos ecuaciones.
E: \(\begin{cases} 2x + 3y = 12 \\ 4x - 3y = 6 \end{cases}\)
P: Los términos en \(y\) son opuestos (\(+3y\) y \(-3y\)): sumamos: \(6x = 18 \Rightarrow x = 3\)
P: Reemplazamos en la primera: \(2\cdot 3 + 3y = 12 \Rightarrow 3y = 6 \Rightarrow y = 2\)
P: Verificamos: \(4\cdot 3 - 3\cdot 2 = 6\) ✓
A: \((x;\ y) = (3;\ 2)\)
X: Resuelvan cada sistema con el método que se indica.
I: \(\begin{cases} x + y = 10 \\ x - y = 2 \end{cases}\) (por suma y resta) || \((x;\ y) = (6;\ 4)\)
I: \(\begin{cases} y = 4x - 5 \\ y = -2x + 13 \end{cases}\) (por igualación) || \((x;\ y) = (3;\ 7)\)
I: \(\begin{cases} y = x + 2 \\ 3x + y = 18 \end{cases}\) (por sustitución) || \((x;\ y) = (4;\ 6)\)
I: \(\begin{cases} 5x + 2y = 19 \\ 3x - 2y = 5 \end{cases}\) (por suma y resta) || \((x;\ y) = (3;\ 2)\)
I: \(\begin{cases} y = 2x - 1 \\ y = -x + 11 \end{cases}\) (por igualación) || \((x;\ y) = (4;\ 7)\)
I: \(\begin{cases} x + 4y = 18 \\ x - 2y = 0 \end{cases}\) (por suma y resta) || \((x;\ y) = (6;\ 3)\)
I: \(\begin{cases} y = 3x + 2 \\ 2x + y = 17 \end{cases}\) (por sustitución) || \((x;\ y) = (3;\ 11)\)
## Problemas con sistemas
H: Pasos para plantear y resolver
R: 1 :: Leer con atención: qué datos son conocidos y qué se pregunta.
R: 2 :: Nombrar las incógnitas (\(x\) e \(y\)) y escribir qué representa cada una.
R: 3 :: Traducir cada condición en una ecuación: tienen que quedar dos ecuaciones.
R: 4 :: Resolver el sistema con el método que convenga.
R: 5 :: Verificar que los valores tengan sentido (no pueden ser negativos si son cantidades).
R: 6 :: Escribir la respuesta con una oración completa.
E: En un cine se vendieron 150 entradas entre normales (a $2500) y de jubilados (a $4000), y se recaudó $435 000. ¿Cuántas entradas de cada tipo se vendieron?
P: \(x\): entradas normales; \(y\): entradas de jubilados.
P: \(\begin{cases} x + y = 150 \\ 2500x + 4000y = 435\,000 \end{cases}\)
P: Por sustitución, despejando \(x = 150 - y\): \(2500\,(150 - y) + 4000y = 435\,000 \Rightarrow 375\,000 + 1500y = 435\,000 \Rightarrow y = 40\)
P: \(x = 150 - 40 = 110\)
A: Se vendieron 110 entradas normales y 40 entradas de jubilados.
X: Planteen y resuelvan. Respondan con una oración completa.
I: La suma de dos números es 50 y su diferencia es 12. ¿Cuáles son esos números? || \(x + y = 50\), \(x - y = 12\). Sumando: \(2x = 62\), \(x = 31\) e \(y = 19\). Los números son 31 y 19.
I: Un padre y su hijo tienen edades cuya diferencia es de 24 años, y la suma de ambas edades es 58 años. ¿Qué edad tiene cada uno? || \(x - y = 24\), \(x + y = 58\). Sumando: \(2x = 82\), \(x = 41\) e \(y = 17\). El padre tiene 41 años y el hijo, 17.
I: En una librería se vendieron 90 cuadernos entre tapa dura (a $2500) y tapa blanda (a $1600), y se recaudó $198 000. ¿Cuántos cuadernos de cada tipo se vendieron? || \(x + y = 90\), \(2500x + 1600y = 198\,000\). Con \(y = 90 - x\): \(900x + 144\,000 = 198\,000\), \(x = 60\), \(y = 30\). Se vendieron 60 de tapa dura y 30 de tapa blanda.
## Cómo graficar un sistema y comprobar la solución
R: 1 :: Despejar \(y\) en cada ecuación, para que queden de la forma \(y = mx + b\).
R: 2 :: Graficar las dos rectas en el mismo sistema de ejes (con la ordenada al origen y la pendiente, o con una tabla de 2 o 3 puntos).
R: 3 :: Marcar el punto donde se cruzan: el **punto de intersección**.
T: El punto de intersección tiene que coincidir **exactamente** con el par \((x;\ y)\) que obtuviste al resolver el sistema. Si no coincide, hay un error en el gráfico o en las cuentas: conviene revisar ambos.
E: Graficar \(\begin{cases} x + y = 10 \\ x - y = 2 \end{cases}\) y comprobar la solución \((6;\ 4)\)
P: Despejamos \(y\) en cada ecuación: \(y = -x + 10\) e \(y = x - 2\).
P: Primera recta: marcamos \((0;\ 10)\) y, con la pendiente \(-1\), avanzamos 1 y bajamos 1. Trazamos la recta.
P: Segunda recta: marcamos \((0;\ -2)\) y, con la pendiente \(1\), avanzamos 1 y subimos 1. Trazamos la recta.
P: Las rectas se cruzan en \((6;\ 4)\): coincide con la solución analítica ✓
G: x -2..11 y -4..11 | 2:pt 0,10 (0; 10) | 2:mv 0,10,1,-1 | 2:fn -1,10 | 3:pt 0,-2 (0; −2) | 3:mv 0,-2,1,1 | 3:fn 1,-2 #2e8b57 | 4:pt 6,4 (6; 4)
A: El punto de intersección es \((6;\ 4)\).
X: Grafiquen en sus carpetas y comprueben con la solución.
I: \(\begin{cases} x + y = 10 \\ x - y = 2 \end{cases}\) || Despejando: \(y = -x + 10\) e \(y = x - 2\). Las rectas se cruzan en \((6;\ 4)\). {plot:x -2..11 y -4..11 | 0:fn -1,10 | 0:fn 1,-2 #2e8b57 | 0:pt 6,4 (6; 4)}
I: \(\begin{cases} y = 4x - 5 \\ y = -2x + 13 \end{cases}\) || Las rectas se cruzan en \((3;\ 7)\). {plot:x -2..8 y -6..14 | 0:fn 4,-5 | 0:fn -2,13 #2e8b57 | 0:pt 3,7 (3; 7)}
# ec2 | Unidad 2 | Ecuaciones de segundo grado
> Para repasar y practicar cómo resolver **ecuaciones de segundo grado**: las incompletas, las que tienen un cuadrado de un binomio y las completas con la fórmula resolvente, y cómo resolver problemas. Cada tema tiene una explicación paso a paso, ejemplos resueltos y ejercicios con sus soluciones, para que puedas autocorregirte.
## Ecuaciones incompletas
T: Una ecuación de segundo grado es **incompleta** cuando no aparece una \(x\) sola, solo \(x^2\). Se despeja \(x^2\) y después se saca raíz cuadrada a ambos lados.
T: Siempre hay que poner el \(\pm\), porque tanto el número positivo como el negativo, elevados al cuadrado, dan el mismo resultado.
E: \(x^2 - 7 = 18\)
P: Despejamos \(x^2\): \(x^2 = 18 + 7 = 25\)
P: Sacamos raíz cuadrada con el \(\pm\): \(x = \pm\sqrt{25}\)
A: \(x = 5\) o \(x = -5\)
X: Resuelvan las siguientes ecuaciones.
I: \(x^2 - 7 = 18\) || \(x^2 = 25\), \(x = \pm\sqrt{25}\), entonces \(x = 5\) o \(x = -5\)
I: \(4x^2 - 5 = 59\) || \(4x^2 = 64\), \(x^2 = 16\), \(x = \pm\sqrt{16}\), entonces \(x = 4\) o \(x = -4\)
I: \(5x^2 + 3 = 48\) || \(5x^2 = 45\), \(x^2 = 9\), \(x = \pm\sqrt{9}\), entonces \(x = 3\) o \(x = -3\)
I: \(2x^2 - 10 = 62\) || \(2x^2 = 72\), \(x^2 = 36\), \(x = \pm\sqrt{36}\), entonces \(x = 6\) o \(x = -6\)
I: \(x^2 + 11 = 15\) || \(x^2 = 4\), \(x = \pm\sqrt{4}\), entonces \(x = 2\) o \(x = -2\)
I: \(2x^2 + 9 = 107\) || \(2x^2 = 98\), \(x^2 = 49\), \(x = \pm\sqrt{49}\), entonces \(x = 7\) o \(x = -7\)
I: \(6x^2 - 10 = 374\) || \(6x^2 = 384\), \(x^2 = 64\), \(x = \pm\sqrt{64}\), entonces \(x = 8\) o \(x = -8\)
I: \(5x^2 + 11 = 416\) || \(5x^2 = 405\), \(x^2 = 81\), \(x = \pm\sqrt{81}\), entonces \(x = 9\) o \(x = -9\)
I: \(x^2 - 15 = 85\) || \(x^2 = 100\), \(x = \pm\sqrt{100}\), entonces \(x = 10\) o \(x = -10\)
I: \(3x^2 - 8 = 355\) || \(3x^2 = 363\), \(x^2 = 121\), \(x = \pm\sqrt{121}\), entonces \(x = 11\) o \(x = -11\)
I: \(4x^2 + 6 = 582\) || \(4x^2 = 576\), \(x^2 = 144\), \(x = \pm\sqrt{144}\), entonces \(x = 12\) o \(x = -12\)
I: \(2x^2 - 13 = -11\) || \(2x^2 = 2\), \(x^2 = 1\), \(x = \pm\sqrt{1}\), entonces \(x = 1\) o \(x = -1\)
## Ecuaciones con cuadrado de un binomio
T: Cuando la ecuación tiene un binomio al cuadrado, primero hay que **desarrollarlo**:
R: Cuadrado de una suma :: \((a + b)^2 = a^2 + 2ab + b^2\)
R: Cuadrado de una resta :: \((a - b)^2 = a^2 - 2ab + b^2\)
T: Después se desarrolla también el otro miembro, se pasan todos los términos a un mismo lado y se reducen los términos semejantes. Queda \(ax^2 + bx + c = 0\), que se resuelve con la fórmula resolvente (o por factor común, si no hay término independiente).
E: \(2(x - 3)^2 + 5 = x(x - 2) + 2\)
P: Desarrollamos cada miembro: \(2(x^2 - 6x + 9) + 5 = x^2 - 2x + 2\)
P: \(2x^2 - 12x + 18 + 5 = x^2 - 2x + 2\)
P: Pasamos todo a la izquierda y reducimos: \(x^2 - 10x + 21 = 0\)
P: Con la fórmula resolvente (ver el tema siguiente): \(x = \frac{10 \pm 4}{2}\)
A: \(x = 7\) o \(x = 3\)
X: Desarrollen el cuadrado del binomio, reduzcan términos semejantes y resuelvan.
I: \(2(x - 2)^2 + 10 = x(x + 4) - 14\) || Queda \(x^{2} - 12 x + 32 = 0\), entonces \(x = 4\) o \(x = 8\)
I: \(2(x + 1)^2 + 3 = x(x + 8) + 10\) || Queda \(x^{2} - 4 x - 5 = 0\), entonces \(x = -1\) o \(x = 5\)
I: \(2(x - 4)^2 - 2 = x(x - 6) + 21\) || Queda \(x^{2} - 10 x + 9 = 0\), entonces \(x = 1\) o \(x = 9\)
I: \(2(x + 2)^2 + 6 = x(x + 4) + 19\) || Queda \(x^{2} + 4 x - 5 = 0\), entonces \(x = -5\) o \(x = 1\)
I: \(2(x - 5)^2 + 7 = x(x - 8) + 37\) || Queda \(x^{2} - 12 x + 20 = 0\), entonces \(x = 2\) o \(x = 10\)
I: \(2(x + 3)^2 + 4 = x(x + 6) + 38\) || Queda \(x^{2} + 6 x - 16 = 0\), entonces \(x = -8\) o \(x = 2\)
I: \(2(x - 1)^2 - 2 = x(x - 1) + 18\) || Queda \(x^{2} - 3 x - 18 = 0\), entonces \(x = -3\) o \(x = 6\)
I: \(2(x + 2)^2 + 9 = x(x + 5) + 45\) || Queda \(x^{2} + 3 x - 28 = 0\), entonces \(x = -7\) o \(x = 4\)
I: \(2(x - 6)^2 + 1 = x(x - 10) + 40\) || Queda \(x^{2} - 14 x + 33 = 0\), entonces \(x = 3\) o \(x = 11\)
I: \(2(x + 4)^2 + 6 = x(x + 5) + 20\) || Queda \(x^{2} + 11 x + 18 = 0\), entonces \(x = -9\) o \(x = -2\)
I: \(2(x - 2)^2 - 5 = x^2 + 12\) || Queda \(x^{2} - 8 x - 9 = 0\), entonces \(x = -1\) o \(x = 9\)
I: \(2(x + 1)^2 + 3 = x(x + 3) + 35\) || Queda \(x^{2} + x - 30 = 0\), entonces \(x = -6\) o \(x = 5\)
## Fórmula resolvente
T: Toda ecuación de la forma \(ax^2 + bx + c = 0\) (con \(a \neq 0\)) se resuelve con la **fórmula resolvente**:
T: \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\)
T: El número \(b^2 - 4ac\) se llama **discriminante**. Si es positivo, hay dos soluciones distintas; si es cero, hay una sola solución; si es negativo, la ecuación no tiene solución en los números reales.
E: \(x^2 - 10x + 21 = 0\)
P: Identificamos: \(a = 1\), \(b = -10\), \(c = 21\)
P: \(x = \frac{-(-10) \pm \sqrt{(-10)^2 - 4\cdot 1\cdot 21}}{2\cdot 1} = \frac{10 \pm \sqrt{100 - 84}}{2} = \frac{10 \pm \sqrt{16}}{2} = \frac{10 \pm 4}{2}\)
P: \(x_1 = \frac{10 + 4}{2} = 7\) y \(x_2 = \frac{10 - 4}{2} = 3\)
A: \(x = 7\) o \(x = 3\)
X: Resuelvan con la fórmula resolvente.
I: \(x^{2} - 5 x + 6 = 0\) || \(a = 1\), \(b = -5\), \(c = 6\). Discriminante: \(1\). \(x = 2\) o \(x = 3\)
I: \(x^{2} + 2 x - 15 = 0\) || \(a = 1\), \(b = 2\), \(c = -15\). Discriminante: \(64\). \(x = -5\) o \(x = 3\)
I: \(x^{2} - x - 12 = 0\) || \(a = 1\), \(b = -1\), \(c = -12\). Discriminante: \(49\). \(x = -3\) o \(x = 4\)
I: \(2 x^{2} - 10 x + 12 = 0\) || \(a = 2\), \(b = -10\), \(c = 12\). Discriminante: \(4\). \(x = 2\) o \(x = 3\)
I: \(x^{2} + 7 x + 10 = 0\) || \(a = 1\), \(b = 7\), \(c = 10\). Discriminante: \(9\). \(x = -5\) o \(x = -2\)
I: \(- x^{2} + 4 x + 21 = 0\) || \(a = -1\), \(b = 4\), \(c = 21\). Discriminante: \(100\). \(x = -3\) o \(x = 7\)
I: \(x^{2} - 6 x + 9 = 0\) || \(a = 1\), \(b = -6\), \(c = 9\). Discriminante: \(0\). Una sola solución: \(x = 3\)
I: \(3 x^{2} + 3 x - 18 = 0\) || \(a = 3\), \(b = 3\), \(c = -18\). Discriminante: \(225\). \(x = -3\) o \(x = 2\)
## Problemas con ecuaciones de segundo grado
R: 1 :: Leer con atención e identificar los datos y qué se pregunta.
R: 2 :: Nombrar la incógnita y escribir qué representa.
R: 3 :: Traducir el enunciado en una ecuación de segundo grado.
R: 4 :: Resolver la ecuación (siempre aparecen dos soluciones).
R: 5 :: Analizar las dos soluciones: muchas veces una no tiene sentido (una longitud o una cantidad no puede ser negativa) y se descarta.
R: 6 :: Escribir la respuesta con una oración completa.
E: Un número positivo aumentado en su cuadrado da 132. ¿Cuál es ese número?
P: \(x\): el número buscado. \(x + x^2 = 132 \Rightarrow x^2 + x - 132 = 0\)
P: Con la resolvente: \(x = 11\) o \(x = -12\)
P: Como el número tiene que ser positivo, descartamos \(-12\).
A: El número es 11.
E: En un rectángulo, la base mide 6 unidades más que la altura. Si su área es 112 unidades cuadradas, ¿cuáles son sus dimensiones?
P: \(h\): la altura; la base es \(h + 6\). Área: \(h\,(h + 6) = 112 \Rightarrow h^2 + 6h - 112 = 0\)
P: Con la resolvente: \(h = 8\) o \(h = -14\). Una longitud no puede ser negativa: descartamos \(-14\).
A: La altura mide 8 y la base mide 14.
X: Resuelvan los problemas. Analicen si las dos soluciones tienen sentido y respondan con una oración.
I: Un número positivo disminuido en su cuadrado da como resultado −90. ¿Cuál es ese número? || \(x - x^2 = -90 \Rightarrow x^2 - x - 90 = 0\): \(x = 10\) o \(x = -9\). El número es 10.
I: En un rectángulo, la base mide 9 unidades más que la altura. Si su área es de 190 unidades cuadradas, ¿cuáles son sus dimensiones? || \(h\,(h + 9) = 190\): \(h = 10\) o \(h = -19\). La altura mide 10 y la base mide 19.
I: La suma entre un número positivo y su cuadrado es 56. ¿Cuál es ese número? || \(x^2 + x - 56 = 0\): \(x = 7\) o \(x = -8\). El número es 7.
I: El cuadrado de un número positivo menos el doble de ese número es igual a 48. ¿Cuál es ese número? || \(x^2 - 2x - 48 = 0\): \(x = 8\) o \(x = -6\). El número es 8.
I: En un rectángulo, la base mide 4 unidades más que la altura. Si su área es de 117 unidades cuadradas, ¿cuáles son sus dimensiones? || \(h\,(h + 4) = 117\): \(h = 9\) o \(h = -13\). La altura mide 9 y la base mide 13.
I: El producto de dos números naturales consecutivos es 110. ¿Cuáles son esos números? || \(x\,(x + 1) = 110\): \(x = 10\) o \(x = -11\) (no es natural). Los números son 10 y 11.
# cuad | Unidad 2 | Función cuadrática
> Para repasar y practicar **función cuadrática**: sus tres formas, cómo armar la fórmula a partir de datos, cómo analizarla completa y cómo resolver problemas de máximo y mínimo. Cada tema tiene una explicación paso a paso, ejemplos resueltos y ejercicios con sus soluciones, para que puedas autocorregirte.
## Las tres formas de la función cuadrática
R: Forma polinómica :: \(f(x) = ax^2 + bx + c\)
R: Forma canónica :: \(f(x) = a(x - x_v)^2 + y_v\), donde \((x_v;\ y_v)\) es el vértice.
R: Forma factorizada :: \(f(x) = a(x - x_1)(x - x_2)\), donde \(x_1\) y \(x_2\) son las raíces (solo existe si tiene raíces reales).
T: En las tres formas, \(a\) es el mismo número: el **coeficiente principal**. Si \(a > 0\) la parábola abre hacia arriba; si \(a < 0\), abre hacia abajo.
## Armar la fórmula a partir de tres puntos (dos son raíces)
R: 1 :: Escribir la forma factorizada con las dos raíces: \(f(x) = a(x - x_1)(x - x_2)\).
R: 2 :: Reemplazar \(x\) e \(y\) con el tercer punto para hallar \(a\).
R: 3 :: Reemplazar \(a\) y desarrollar para llegar a la forma polinómica.
E: Raíces \(x_1 = -1\) y \(x_2 = 4\), pasa por \((2;\ -6)\)
P: \(f(x) = a(x + 1)(x - 4)\)
P: Reemplazamos el punto \((2;\ -6)\): \(-6 = a\,(2 + 1)(2 - 4) = a\cdot 3\cdot(-2) = -6a \Rightarrow a = 1\)
P: Desarrollamos: \(f(x) = (x + 1)(x - 4) = x^2 - 4x + x - 4\)
A: \(f(x) = (x + 1)(x - 4) = x^2 - 3x - 4\)
X: Hallen \(f(x)\) en forma factorizada y polinómica.
I: Raíces \(x_1 = 2\) y \(x_2 = 5\); pasa por \((1;\ 12)\). || \(12 = a\,(1 - 2)(1 - 5)\), entonces \(a = 3\). \(f(x) = 3(x - 2)(x - 5) = 3 x^{2} - 21 x + 30\)
I: Raíces \(x_1 = -3\) y \(x_2 = 2\); pasa por \((0;\ 12)\). || \(12 = a\,(0 + 3)(0 - 2)\), entonces \(a = -2\). \(f(x) = -2(x + 3)(x - 2) = - 2 x^{2} - 2 x + 12\)
I: Raíces \(x_1 = -4\) y \(x_2 = 1\); pasa por \((2;\ 18)\). || \(18 = a\,(2 + 4)(2 - 1)\), entonces \(a = 3\). \(f(x) = 3(x + 4)(x - 1) = 3 x^{2} + 9 x - 12\)
I: Raíces \(x_1 = -2\) y \(x_2 = 6\); pasa por \((3;\ -15)\). || \(-15 = a\,(3 + 2)(3 - 6)\), entonces \(a = 1\). \(f(x) = (x + 2)(x - 6) = x^{2} - 4 x - 12\)
I: Raíces \(x_1 = 1\) y \(x_2 = 7\); pasa por \((4;\ -18)\). || \(-18 = a\,(4 - 1)(4 - 7)\), entonces \(a = 2\). \(f(x) = 2(x - 1)(x - 7) = 2 x^{2} - 16 x + 14\)
I: Raíces \(x_1 = -5\) y \(x_2 = -1\); pasa por \((0;\ 10)\). || \(10 = a\,(0 + 5)(0 + 1)\), entonces \(a = 2\). \(f(x) = 2(x + 5)(x + 1) = 2 x^{2} + 12 x + 10\)
## Armar la fórmula a partir del vértice y el coeficiente principal
R: 1 :: Escribir la forma canónica: \(f(x) = a(x - x_v)^2 + y_v\).
R: 2 :: Desarrollar el cuadrado del binomio y distribuir \(a\) para llegar a la forma polinómica.
E: Vértice \((3;\ -4)\) y \(a = 2\)
P: Forma canónica: \(f(x) = 2(x - 3)^2 - 4\)
P: Desarrollamos: \(2(x^2 - 6x + 9) - 4 = 2x^2 - 12x + 18 - 4\)
A: \(f(x) = 2(x - 3)^2 - 4 = 2x^2 - 12x + 14\)
X: Hallen \(f(x)\) en forma canónica y polinómica.
I: Vértice \((-2;\ 5)\), \(a = -1\). || \(f(x) = -(x + 2)^{2} + 5 = - x^{2} - 4 x + 1\)
I: Vértice \((1;\ -6)\), \(a = 3\). || \(f(x) = 3(x - 1)^{2} - 6 = 3 x^{2} - 6 x - 3\)
I: Vértice \((4;\ -2)\), \(a = 1\). || \(f(x) = (x - 4)^{2} - 2 = x^{2} - 8 x + 14\)
I: Vértice \((-3;\ 7)\), \(a = -2\). || \(f(x) = -2(x + 3)^{2} + 7 = - 2 x^{2} - 12 x - 11\)
I: Vértice \((2;\ 10)\), \(a = -1\). || \(f(x) = -(x - 2)^{2} + 10 = - x^{2} + 4 x + 6\)
I: Vértice \((-1;\ -8)\), \(a = 2\). || \(f(x) = 2(x + 1)^{2} - 8 = 2 x^{2} + 4 x - 6\)
## Análisis completo de una función cuadrática
R: Dominio :: siempre es \(\mathbb{R}\).
R: Raíces :: se igualan \(f(x) = 0\) y se resuelve con la fórmula resolvente.
R: Vértice :: \(x_v = -\frac{b}{2a}\) y después \(y_v = f(x_v)\).
R: Eje de simetría :: la recta vertical \(x = x_v\).
R: Ordenada al origen :: es \(f(0) = c\).
R: Imagen :: si \(a > 0\): \([y_v;\ +\infty)\); si \(a < 0\): \((-\infty;\ y_v]\).
R: Crecimiento :: si \(a > 0\), decrece antes del vértice y crece después; si \(a < 0\), al revés.
R: \(C^+\) y \(C^-\) :: los intervalos de \(x\) donde \(f(x) > 0\) y donde \(f(x) < 0\) (se miran las raíces y el signo de \(a\)).
E: Analizar \(f(x) = x^2 - 4x - 5\)
P: Raíces: \(x = \frac{4 \pm \sqrt{16 + 20}}{2} = \frac{4 \pm 6}{2}\), entonces \(x_1 = 5\) y \(x_2 = -1\).
P: Vértice: \(x_v = -\frac{-4}{2\cdot 1} = 2\), \(y_v = f(2) = 4 - 8 - 5 = -9\). \(V = (2;\ -9)\).
P: Dominio: \(\mathbb{R}\). Imagen: \([-9;\ +\infty)\) porque \(a = 1 > 0\). Eje de simetría: \(x = 2\). Ordenada al origen: \(-5\).
P: Decrece en \((-\infty;\ 2)\) y crece en \((2;\ +\infty)\).
P: \(C^+ = (-\infty;\ -1) \cup (5;\ +\infty)\) y \(C^- = (-1;\ 5)\).
P: Forma canónica: \((x - 2)^2 - 9\). Forma factorizada: \((x + 1)(x - 5)\).
G: x -2..6 y -10..3 | 6:pt -1,0 (-1; 0) | 6:pt 5,0 (5; 0) | 6:pt 2,-9 V(2; -9) | 6:vl 2 eje x = 2 | 6:pt 0,-5 (0; -5) | 6:sg 0,-5,4,-5 | 6:pt 4,-5 (4; -5) | 6:fn 1,-4,-5
A: Parábola que abre hacia arriba, con vértice \((2;\ -9)\), raíces \(-1\) y \(5\) y ordenada al origen \(-5\).
X: Analicen completamente cada función.
I: \(f(x) = x^{2} - 2 x - 24\) || Raíces \(-4\) y \(6\); \(V = (1;\ -25)\); eje \(x = 1\); ordenada \(-24\); Im \(= [-25;\ +\infty)\); decrece en \((-\infty;\ 1)\), crece en \((1;\ +\infty)\); \(C^+ = (-\infty;\ -4) \cup (6;\ +\infty)\), \(C^- = (-4;\ 6)\); canónica \((x - 1)^{2} - 25\); factorizada \((x + 4)(x - 6)\). {plot:x -5..7 y -26..3 | 0:pt -4,0 (-4; 0) | 0:pt 6,0 (6; 0) | 0:pt 1,-25 V(1; -25) | 0:vl 1 eje x = 1 | 0:pt 0,-24 (0; -24) | 0:sg 0,-24,2,-24 | 0:pt 2,-24 (2; -24) | 0:fn 1,-2,-24}
I: \(f(x) = - x^{2} + 6 x + 7\) || Raíces \(-1\) y \(7\); \(V = (3;\ 16)\); eje \(x = 3\); ordenada \(7\); Im \(= (-\infty;\ 16]\); crece en \((-\infty;\ 3)\), decrece en \((3;\ +\infty)\); \(C^+ = (-1;\ 7)\), \(C^- = (-\infty;\ -1) \cup (7;\ +\infty)\); canónica \(-(x - 3)^{2} + 16\); factorizada \(-(x + 1)(x - 7)\). {plot:x -2..8 y -3..17 | 0:pt -1,0 (-1; 0) | 0:pt 7,0 (7; 0) | 0:pt 3,16 V(3; 16) | 0:vl 3 eje x = 3 | 0:pt 0,7 (0; 7) | 0:sg 0,7,6,7 | 0:pt 6,7 (6; 7) | 0:fn -1,6,7}
I: \(f(x) = x^{2} - 2 x - 48\) || Raíces \(-6\) y \(8\); \(V = (1;\ -49)\); eje \(x = 1\); ordenada \(-48\); Im \(= [-49;\ +\infty)\); decrece en \((-\infty;\ 1)\), crece en \((1;\ +\infty)\); \(C^+ = (-\infty;\ -6) \cup (8;\ +\infty)\), \(C^- = (-6;\ 8)\); canónica \((x - 1)^{2} - 49\); factorizada \((x + 6)(x - 8)\). {plot:x -7..9 y -50..3 | 0:pt -6,0 (-6; 0) | 0:pt 8,0 (8; 0) | 0:pt 1,-49 V(1; -49) | 0:vl 1 eje x = 1 | 0:pt 0,-48 (0; -48) | 0:sg 0,-48,2,-48 | 0:pt 2,-48 (2; -48) | 0:fn 1,-2,-48}
I: \(f(x) = - x^{2} + 6 x + 27\) || Raíces \(-3\) y \(9\); \(V = (3;\ 36)\); eje \(x = 3\); ordenada \(27\); Im \(= (-\infty;\ 36]\); crece en \((-\infty;\ 3)\), decrece en \((3;\ +\infty)\); \(C^+ = (-3;\ 9)\), \(C^- = (-\infty;\ -3) \cup (9;\ +\infty)\); canónica \(-(x - 3)^{2} + 36\); factorizada \(-(x + 3)(x - 9)\). {plot:x -4..10 y -3..37 | 0:pt -3,0 (-3; 0) | 0:pt 9,0 (9; 0) | 0:pt 3,36 V(3; 36) | 0:vl 3 eje x = 3 | 0:pt 0,27 (0; 27) | 0:sg 0,27,6,27 | 0:pt 6,27 (6; 27) | 0:fn -1,6,27}
I: \(f(x) = 2 x^{2} - 4 x - 16\) || Raíces \(-2\) y \(4\); \(V = (1;\ -18)\); eje \(x = 1\); ordenada \(-16\); Im \(= [-18;\ +\infty)\); decrece en \((-\infty;\ 1)\), crece en \((1;\ +\infty)\); \(C^+ = (-\infty;\ -2) \cup (4;\ +\infty)\), \(C^- = (-2;\ 4)\); canónica \(2(x - 1)^{2} - 18\); factorizada \(2(x + 2)(x - 4)\). {plot:x -3..5 y -19..3 | 0:pt -2,0 (-2; 0) | 0:pt 4,0 (4; 0) | 0:pt 1,-18 V(1; -18) | 0:vl 1 eje x = 1 | 0:pt 0,-16 (0; -16) | 0:sg 0,-16,2,-16 | 0:pt 2,-16 (2; -16) | 0:fn 2,-4,-16}
I: \(f(x) = - 2 x^{2} + 8 x + 10\) || Raíces \(-1\) y \(5\); \(V = (2;\ 18)\); eje \(x = 2\); ordenada \(10\); Im \(= (-\infty;\ 18]\); crece en \((-\infty;\ 2)\), decrece en \((2;\ +\infty)\); \(C^+ = (-1;\ 5)\), \(C^- = (-\infty;\ -1) \cup (5;\ +\infty)\); canónica \(-2(x - 2)^{2} + 18\); factorizada \(-2(x + 1)(x - 5)\). {plot:x -2..6 y -3..19 | 0:pt -1,0 (-1; 0) | 0:pt 5,0 (5; 0) | 0:pt 2,18 V(2; 18) | 0:vl 2 eje x = 2 | 0:pt 0,10 (0; 10) | 0:sg 0,10,4,10 | 0:pt 4,10 (4; 10) | 0:fn -2,8,10}
## Cómo graficar una función cuadrática
R: 1 :: Calcular las **raíces** y marcarlas sobre el eje \(x\).
R: 2 :: Calcular el **vértice** y marcarlo.
R: 3 :: Trazar el **eje de simetría**: la recta vertical punteada \(x = x_v\).
R: 4 :: Marcar la **ordenada al origen** \((0;\ c)\).
R: 5 :: Marcar el **punto simétrico** de la ordenada al origen: está a la misma altura, del otro lado del eje y a la misma distancia.
R: 6 :: Unir todos los puntos con una curva suave: la **parábola**.
E: Graficar \(f(x) = x^2 - 2x - 3\)
P: Raíces: \(x = \frac{2 \pm \sqrt{4 + 12}}{2} = \frac{2 \pm 4}{2}\), o sea \(x_1 = 3\) y \(x_2 = -1\). Las marcamos en el eje \(x\).
P: Vértice: \(x_v = -\frac{-2}{2\cdot 1} = 1\) y \(y_v = f(1) = 1 - 2 - 3 = -4\). Marcamos \(V = (1;\ -4)\).
P: Eje de simetría: la recta vertical \(x = 1\), que pasa por el vértice.
P: Ordenada al origen: \(f(0) = -3\). Marcamos \((0;\ -3)\).
P: Punto simétrico: \((0;\ -3)\) está a 1 lugar a la izquierda del eje; su simétrico está a 1 lugar a la derecha y a la misma altura: \((2;\ -3)\).
P: Unimos todos los puntos con una curva suave. Como \(a = 1 > 0\), la parábola abre hacia arriba.
G: x -2..4 y -5..3 | 1:pt -1,0 (-1; 0) | 1:pt 3,0 (3; 0) | 2:pt 1,-4 V(1; -4) | 3:vl 1 eje x = 1 | 4:pt 0,-3 (0; -3) | 5:sg 0,-3,2,-3 | 5:pt 2,-3 (2; -3) | 6:fn 1,-2,-3
A: Parábola que abre hacia arriba, con vértice \((1;\ -4)\), raíces \(-1\) y \(3\) y ordenada al origen \(-3\).
E: Graficar \(f(x) = -x^2 + 4x + 5\)
P: Raíces: \(x = \frac{-4 \pm \sqrt{16 + 20}}{2\cdot(-1)} = \frac{-4 \pm 6}{-2}\), o sea \(x_1 = -1\) y \(x_2 = 5\).
P: Vértice: \(x_v = -\frac{4}{2\cdot(-1)} = 2\) y \(y_v = f(2) = -4 + 8 + 5 = 9\). \(V = (2;\ 9)\).
P: Eje de simetría: \(x = 2\).
P: Ordenada al origen: \(f(0) = 5\). Marcamos \((0;\ 5)\).
P: Punto simétrico: \((0;\ 5)\) está a 2 lugares a la izquierda del eje, así que su simétrico es \((4;\ 5)\).
P: Unimos los puntos. Como \(a = -1 < 0\), la parábola abre hacia abajo.
G: x -2..6 y -3..10 | 1:pt -1,0 (-1; 0) | 1:pt 5,0 (5; 0) | 2:pt 2,9 V(2; 9) | 3:vl 2 eje x = 2 | 4:pt 0,5 (0; 5) | 5:sg 0,5,4,5 | 5:pt 4,5 (4; 5) | 6:fn -1,4,5
A: Parábola que abre hacia abajo, con vértice \((2;\ 9)\), raíces \(-1\) y \(5\) y ordenada al origen \(5\).
X: Grafiquen cada función en sus carpetas marcando raíces, vértice, eje de simetría, ordenada al origen y su simétrico. Después comparen con la solución.
I: \(f(x) = x^{2} - 6 x + 5\) || Raíces \(1\) y \(5\); \(V = (3;\ -4)\); eje \(x = 3\); ordenada \((0;\ 5)\); simétrico \((6;\ 5)\). {plot:x -1..7 y -5..8 | 0:pt 1,0 (1; 0) | 0:pt 5,0 (5; 0) | 0:pt 3,-4 V(3; -4) | 0:vl 3 eje x = 3 | 0:pt 0,5 (0; 5) | 0:sg 0,5,6,5 | 0:pt 6,5 (6; 5) | 0:fn 1,-6,5}
I: \(f(x) = x^{2} + 2 x - 8\) || Raíces \(-4\) y \(2\); \(V = (-1;\ -9)\); eje \(x = -1\); ordenada \((0;\ -8)\); simétrico \((-2;\ -8)\). {plot:x -5..3 y -10..3 | 0:pt -4,0 (-4; 0) | 0:pt 2,0 (2; 0) | 0:pt -1,-9 V(-1; -9) | 0:vl -1 eje x = -1 | 0:pt 0,-8 (0; -8) | 0:sg 0,-8,-2,-8 | 0:pt -2,-8 (-2; -8) | 0:fn 1,2,-8}
I: \(f(x) = - x^{2} + 2 x + 3\) || Raíces \(-1\) y \(3\); \(V = (1;\ 4)\); eje \(x = 1\); ordenada \((0;\ 3)\); simétrico \((2;\ 3)\). {plot:x -2..4 y -3..5 | 0:pt -1,0 (-1; 0) | 0:pt 3,0 (3; 0) | 0:pt 1,4 V(1; 4) | 0:vl 1 eje x = 1 | 0:pt 0,3 (0; 3) | 0:sg 0,3,2,3 | 0:pt 2,3 (2; 3) | 0:fn -1,2,3}
I: \(f(x) = - x^{2} - 4 x + 5\) || Raíces \(-5\) y \(1\); \(V = (-2;\ 9)\); eje \(x = -2\); ordenada \((0;\ 5)\); simétrico \((-4;\ 5)\). {plot:x -6..2 y -3..10 | 0:pt -5,0 (-5; 0) | 0:pt 1,0 (1; 0) | 0:pt -2,9 V(-2; 9) | 0:vl -2 eje x = -2 | 0:pt 0,5 (0; 5) | 0:sg 0,5,-4,5 | 0:pt -4,5 (-4; 5) | 0:fn -1,-4,5}
I: \(f(x) = x^{2} - 4 x\) || Raíces \(0\) y \(4\); \(V = (2;\ -4)\); eje \(x = 2\); ordenada \((0;\ 0)\); simétrico \((4;\ 0)\). {plot:x -1..5 y -5..3 | 0:pt 0,0 (0; 0) | 0:pt 4,0 (4; 0) | 0:pt 2,-4 V(2; -4) | 0:vl 2 eje x = 2 | 0:pt 0,0 (0; 0) | 0:sg 0,0,4,0 | 0:pt 4,0 (4; 0) | 0:fn 1,-4,0}
I: \(f(x) = 2 x^{2} - 4 x - 6\) || Raíces \(-1\) y \(3\); \(V = (1;\ -8)\); eje \(x = 1\); ordenada \((0;\ -6)\); simétrico \((2;\ -6)\). {plot:x -2..4 y -9..3 | 0:pt -1,0 (-1; 0) | 0:pt 3,0 (3; 0) | 0:pt 1,-8 V(1; -8) | 0:vl 1 eje x = 1 | 0:pt 0,-6 (0; -6) | 0:sg 0,-6,2,-6 | 0:pt 2,-6 (2; -6) | 0:fn 2,-4,-6}
## Problemas de máximo y mínimo
T: Muchas situaciones (altura máxima de un objeto, ganancia máxima, área máxima) se resuelven con una función cuadrática. El máximo o el mínimo siempre está en el **vértice**: \(x_v\) dice **cuándo** se alcanza y \(y_v\) dice **cuál** es ese valor.
E: La altura (en metros) de una pelota es \(h(t) = -t^2 + 10t + 11\) (\(t\) en segundos). ¿Cuándo alcanza la altura máxima y cuál es?
P: \(t_v = -\frac{10}{2\cdot(-1)} = 5\)
P: \(h(5) = -25 + 50 + 11 = 36\)
A: La pelota alcanza su altura máxima de 36 metros a los 5 segundos.
X: Resuelvan y respondan con una oración completa.
I: La altura (en metros) de un cohete de juguete es \(h(t) = -t^2 + 14t + 15\) (\(t\) en segundos). ¿En qué momento alcanza la altura máxima, y cuál es esa altura? || \(x_v = -\frac{14}{2\cdot(-1)} = 7\) y el valor en el vértice es \(64\). Altura máxima de 64 metros a los 7 segundos.
I: La ganancia de una empresa (en miles de pesos) según la cantidad \(x\) de productos vendidos es \(G(x) = -x^2 + 16x - 28\). ¿Cuántos productos hay que vender para obtener la ganancia máxima, y cuál es esa ganancia? || \(x_v = -\frac{16}{2\cdot(-1)} = 8\) y el valor en el vértice es \(36\). Ganancia máxima de 36 mil pesos vendiendo 8 productos.
I: La altura (en metros) de un globo de juguete lanzado con una catapulta es \(h(t) = -t^2 + 20t + 25\). ¿En qué momento alcanza la altura máxima, y cuál es esa altura? || \(x_v = -\frac{20}{2\cdot(-1)} = 10\) y el valor en el vértice es \(125\). Altura máxima de 125 metros a los 10 segundos.
I: La ganancia de un kiosco (en miles de pesos) según la cantidad \(x\) de productos vendidos es \(G(x) = -x^2 + 24x - 80\). ¿Cuántos productos hay que vender para obtener la ganancia máxima, y cuál es esa ganancia? || \(x_v = -\frac{24}{2\cdot(-1)} = 12\) y el valor en el vértice es \(64\). Ganancia máxima de 64 mil pesos vendiendo 12 productos.
I: Un granjero tiene 40 metros de alambre para cercar un corral rectangular apoyado contra una pared. Si \(x\) es el ancho, el área es \(A(x) = -2x^2 + 40x\). ¿Qué ancho da el área máxima, y cuál es esa área? || \(x_v = -\frac{40}{2\cdot(-2)} = 10\) y el valor en el vértice es \(200\). Con un ancho de 10 m se logra el área máxima de 200 m².
I: La altura (en metros) de una pelota pateada es \(h(t) = -5t^2 + 20t\). ¿En qué momento alcanza la altura máxima, y cuál es esa altura? || \(x_v = -\frac{20}{2\cdot(-5)} = 2\) y el valor en el vértice es \(20\). Altura máxima de 20 metros a los 2 segundos.
# rai | Unidades 4 y 5 | Raíces de un polinomio
> Para repasar cómo las **raíces de una función polinómica y su multiplicidad** determinan la forma del gráfico. Lo más importante es que puedas **graficar vos mism@** a partir de la fórmula factorizada. Cada tema tiene una explicación paso a paso, ejemplos resueltos y ejercicios con sus soluciones, para que puedas autocorregirte.
## Raíces y su multiplicidad
T: Si una función está factorizada como \(f(x) = (x - r)^m\cdot(\dots)\), decimos que \(r\) es una raíz de **multiplicidad** \(m\). La multiplicidad dice qué hace la curva al pasar por esa raíz:
R: Multiplicidad impar (1, 3, 5, …) :: la curva **corta** al eje \(x\) (cambia de signo).
R: Multiplicidad par (2, 4, 6, …) :: la curva **toca** al eje \(x\) y rebota, sin cambiar de signo (es tangente).
T: Cuanto mayor es la multiplicidad, **más aplanada** se ve la curva cerca de esa raíz.
E: \(f(x) = (x + 3)(x - 1)^2(x - 4)\)
P: \(x = -3\): multiplicidad 1, corta.
P: \(x = 1\): multiplicidad 2, toca.
P: \(x = 4\): multiplicidad 1, corta.
G: Q 1;-3:1,1:2,4:1 | 1:rt | 3:cv
A: Corta en \(-3\) y en \(4\), toca en \(1\).
## Comportamiento en los extremos
T: El **grado** (la suma de todas las multiplicidades) y el **signo del coeficiente principal** dicen hacia dónde va la curva en los extremos:
R: Grado par :: coeficiente positivo: los dos extremos hacia \(+\infty\). Coeficiente negativo: los dos hacia \(-\infty\).
R: Grado impar :: coeficiente positivo: el izquierdo hacia \(-\infty\) y el derecho hacia \(+\infty\). Coeficiente negativo: al revés.
T: Comparemos un grado impar y un grado par, los dos con coeficiente positivo: {poly:1;-2:1,1:1,3:1;Grado 3 (impar)} {poly:1;-2:2,1:1,3:1;Grado 4 (par)}
## Cómo graficar a partir de la forma factorizada
R: 1 :: Hallar todas las raíces y la multiplicidad de cada una.
R: 2 :: En cada raíz, decidir si la curva corta (impar) o toca (par).
R: 3 :: Calcular el grado y mirar el signo del coeficiente principal, para saber qué pasa en los extremos.
R: 4 :: Calcular la ordenada al origen \(f(0)\) y marcarla en el eje \(y\).
R: 5 :: Trazar la curva de izquierda a derecha respetando todo lo anterior.
E: Graficar \(h(x) = (x + 3)(x - 1)(x - 4)^2\)
P: Raíces: \(x = -3\) (mult. 1, corta), \(x = 1\) (mult. 1, corta), \(x = 4\) (mult. 2, toca).
P: Grado 4 (par) y coeficiente positivo: los dos extremos van hacia \(+\infty\).
P: Ordenada al origen: \(h(0) = 3\cdot(-1)\cdot(-4)^2 = -48\).
P: Trazamos la curva de izquierda a derecha: viene de arriba, corta en \(-3\), pasa por \((0;\ -48)\), corta en \(1\), y toca en \(4\) y vuelve a subir.
G: Q 1;-3:1,1:1,4:2 | 1:rt | 2:ex | 3:oo -48 h(0) = −48 | 4:cv
A: Viene de arriba, corta en \(-3\), sube y corta en \(1\), baja, toca en \(4\) y vuelve a subir.
X: Para cada función, indiquen cada raíz con su multiplicidad (si corta o toca) y cómo es la curva en los extremos.
I: \(f(x) = (x - 4)(x - 1)^{2}(x + 3)\) || \(x = -3\) (mult. 1, corta); \(x = 1\) (mult. 2, toca); \(x = 4\) (mult. 1, corta). Grado 4: los dos extremos hacia \(+\infty\).
I: \(f(x) = (x - 2)(x + 1)^{2}(x + 4)\) || \(x = -4\) (mult. 1, corta); \(x = -1\) (mult. 2, toca); \(x = 2\) (mult. 1, corta). Grado 4: los dos extremos hacia \(+\infty\).
I: \(f(x) = (x - 3)^{2}x(x + 2)\) || \(x = -2\) (mult. 1, corta); \(x = 0\) (mult. 1, corta); \(x = 3\) (mult. 2, toca). Grado 4: los dos extremos hacia \(+\infty\).
I: \(f(x) = (x - 2)(x - 1)(x + 5)^{2}\) || \(x = -5\) (mult. 2, toca); \(x = 1\) (mult. 1, corta); \(x = 2\) (mult. 1, corta). Grado 4: los dos extremos hacia \(+\infty\).
I: \(f(x) = -(x - 2)x^{2}(x + 3)\) || \(x = -3\) (mult. 1, corta); \(x = 0\) (mult. 2, toca); \(x = 2\) (mult. 1, corta). Grado 4: los dos extremos hacia \(-\infty\).
I: \(f(x) = (x - 4)(x + 2)^{2}(x + 5)\) || \(x = -5\) (mult. 1, corta); \(x = -2\) (mult. 2, toca); \(x = 4\) (mult. 1, corta). Grado 4: los dos extremos hacia \(+\infty\).
I: \(f(x) = (x - 3)(x - 1)^{3}(x + 2)\) || \(x = -2\) (mult. 1, corta); \(x = 1\) (mult. 3, corta); \(x = 3\) (mult. 1, corta). Grado 5: izquierdo hacia \(-\infty\), derecho hacia \(+\infty\).
I: \(f(x) = -(x - 2)(x + 1)^{3}(x + 4)\) || \(x = -4\) (mult. 1, corta); \(x = -1\) (mult. 3, corta); \(x = 2\) (mult. 1, corta). Grado 5: izquierdo hacia \(+\infty\), derecho hacia \(-\infty\).
I: \(f(x) = (x - 3)(x - 1)x(x + 1)\) || \(x = -1\) (mult. 1, corta); \(x = 0\) (mult. 1, corta); \(x = 1\) (mult. 1, corta); \(x = 3\) (mult. 1, corta). Grado 4: los dos extremos hacia \(+\infty\).
I: \(f(x) = (x - 4)(x - 2)^{2}x(x + 3)\) || \(x = -3\) (mult. 1, corta); \(x = 0\) (mult. 1, corta); \(x = 2\) (mult. 2, toca); \(x = 4\) (mult. 1, corta). Grado 5: izquierdo hacia \(-\infty\), derecho hacia \(+\infty\).
I: \(f(x) = -(x - 3)(x - 1)(x + 2)^{4}\) || \(x = -2\) (mult. 4, toca); \(x = 1\) (mult. 1, corta); \(x = 3\) (mult. 1, corta). Grado 6: los dos extremos hacia \(-\infty\).
I: \(f(x) = (x - 2)(x - 1)x(x + 1)(x + 3)\) || \(x = -3\) (mult. 1, corta); \(x = -1\) (mult. 1, corta); \(x = 0\) (mult. 1, corta); \(x = 1\) (mult. 1, corta); \(x = 2\) (mult. 1, corta). Grado 5: izquierdo hacia \(-\infty\), derecho hacia \(+\infty\).
X: Grafiquen cada función en sus carpetas. Después toquen **Ver solución** para comparar con el gráfico.
I: \(f(x) = (x + 4)x(x - 2)\) || \(x = -4\) (mult. 1, corta); \(x = 0\) (mult. 1, corta); \(x = 2\) (mult. 1, corta). Grado 3: izquierdo hacia \(-\infty\), derecho hacia \(+\infty\). {poly:1;-4:1,0:1,2:1}
I: \(f(x) = -(x + 2)(x - 1)(x - 3)\) || \(x = -2\) (mult. 1, corta); \(x = 1\) (mult. 1, corta); \(x = 3\) (mult. 1, corta). Grado 3: izquierdo hacia \(+\infty\), derecho hacia \(-\infty\). {poly:-1;-2:1,1:1,3:1}
I: \(f(x) = (x + 3)^{2}(x - 1)(x - 2)\) || \(x = -3\) (mult. 2, toca); \(x = 1\) (mult. 1, corta); \(x = 2\) (mult. 1, corta). Grado 4: los dos extremos hacia \(+\infty\). {poly:1;-3:2,1:1,2:1}
I: \(f(x) = (x + 1)(x - 2)^{2}(x - 4)\) || \(x = -1\) (mult. 1, corta); \(x = 2\) (mult. 2, toca); \(x = 4\) (mult. 1, corta). Grado 4: los dos extremos hacia \(+\infty\). {poly:1;-1:1,2:2,4:1}
I: \(f(x) = -x^{2}(x + 2)(x - 3)\) || \(x = -2\) (mult. 1, corta); \(x = 0\) (mult. 2, toca); \(x = 3\) (mult. 1, corta). Grado 4: los dos extremos hacia \(-\infty\). {poly:-1;0:2,-2:1,3:1}
I: \(f(x) = (x + 4)(x + 1)^{2}(x - 2)\) || \(x = -4\) (mult. 1, corta); \(x = -1\) (mult. 2, toca); \(x = 2\) (mult. 1, corta). Grado 4: los dos extremos hacia \(+\infty\). {poly:1;-4:1,-1:2,2:1}
I: \(f(x) = (x + 3)(x + 1)(x - 1)(x - 3)\) || \(x = -3\) (mult. 1, corta); \(x = -1\) (mult. 1, corta); \(x = 1\) (mult. 1, corta); \(x = 3\) (mult. 1, corta). Grado 4: los dos extremos hacia \(+\infty\). {poly:1;-3:1,-1:1,1:1,3:1}
I: \(f(x) = -(x + 2)^{3}(x - 1)(x - 3)\) || \(x = -2\) (mult. 3, corta); \(x = 1\) (mult. 1, corta); \(x = 3\) (mult. 1, corta). Grado 5: izquierdo hacia \(+\infty\), derecho hacia \(-\infty\). {poly:-1;-2:3,1:1,3:1}
I: \(f(x) = (x + 1)(x - 1)^{3}(x - 3)\) || \(x = -1\) (mult. 1, corta); \(x = 1\) (mult. 3, corta); \(x = 3\) (mult. 1, corta). Grado 5: izquierdo hacia \(-\infty\), derecho hacia \(+\infty\). {poly:1;-1:1,1:3,3:1}
I: \(f(x) = (x + 3)x(x - 2)^{2}(x - 4)\) || \(x = -3\) (mult. 1, corta); \(x = 0\) (mult. 1, corta); \(x = 2\) (mult. 2, toca); \(x = 4\) (mult. 1, corta). Grado 5: izquierdo hacia \(-\infty\), derecho hacia \(+\infty\). {poly:1;-3:1,0:1,2:2,4:1}
I: \(f(x) = (x + 2)x^{2}(x - 1)(x - 3)\) || \(x = -2\) (mult. 1, corta); \(x = 0\) (mult. 2, toca); \(x = 1\) (mult. 1, corta); \(x = 3\) (mult. 1, corta). Grado 5: izquierdo hacia \(-\infty\), derecho hacia \(+\infty\). {poly:1;-2:1,0:2,1:1,3:1}
I: \(f(x) = -(x + 4)^{2}(x + 1)(x - 1)(x - 3)\) || \(x = -4\) (mult. 2, toca); \(x = -1\) (mult. 1, corta); \(x = 1\) (mult. 1, corta); \(x = 3\) (mult. 1, corta). Grado 5: izquierdo hacia \(+\infty\), derecho hacia \(-\infty\). {poly:-1;-4:2,-1:1,1:1,3:1}
## Inventar una función que cumpla condiciones
R: 1 :: Elegir tantas raíces distintas como pida el enunciado.
R: 2 :: Repartir las multiplicidades para que **sumen exactamente el grado** pedido y se cumplan las condiciones extra.
R: 3 :: Escribir la función en forma factorizada.
R: 4 :: Graficarla con los pasos del tema anterior.
E: Grado 5; exactamente 3 raíces distintas; al menos una de multiplicidad impar mayor que 1.
P: Elegimos las raíces \(-2\), \(1\) y \(3\).
P: Repartimos: \(-2\) con multiplicidad 3, y \(1\) y \(3\) con multiplicidad 1. Suma: \(3 + 1 + 1 = 5\) ✓
P: \(h(x) = (x + 2)^3(x - 1)(x - 3)\). Grado 5 con coeficiente positivo: empieza abajo y termina arriba.
G: Q 1;-2:3,1:1,3:1 | 3:rt | 3:ex | 3:cv
A: \(h(x) = (x + 2)^3(x - 1)(x - 3)\) (hay muchas respuestas correctas).
X: Inventen una función para cada caso, escríbanla factorizada y grafíquenla. Hay muchas respuestas correctas: la solución muestra un ejemplo.
I: Grado 4; exactamente 2 raíces distintas; las dos de multiplicidad par. || Por ejemplo \(h(x) = (x + 1)^{2}(x - 2)^{2}\). La suma de multiplicidades tiene que dar 4 (2 + 2). Toca el eje en las dos raíces. {poly:1;-1:2,2:2}
I: Grado 4; exactamente 4 raíces distintas; todas de multiplicidad 1. || Por ejemplo \(h(x) = (x + 3)(x + 1)(x - 1)(x - 3)\). Corta en las 4 raíces. {poly:1;-3:1,-1:1,1:1,3:1}
I: Grado 5; exactamente 2 raíces distintas; una de multiplicidad 1 y la otra de multiplicidad par. || Por ejemplo \(h(x) = (x + 2)(x - 1)^{4}\). 1 + 4 = 5. Corta en una y toca (aplanada) en la otra. {poly:1;-2:1,1:4}
I: Grado 5; exactamente 5 raíces distintas; todas de multiplicidad 1. || Por ejemplo \(h(x) = (x + 3)(x + 1)x(x - 2)(x - 3)\). Corta en las 5 raíces. {poly:1;-3:1,-1:1,0:1,2:1,3:1}
I: Grado 6; exactamente 4 raíces distintas; al menos una de multiplicidad 3. || Por ejemplo \(h(x) = (x + 2)^{3}x(x - 1)(x - 3)\). 3 + 1 + 1 + 1 = 6. Corta aplanada en la de multiplicidad 3. {poly:1;-2:3,0:1,1:1,3:1}
I: Grado 6; exactamente 2 raíces distintas; las dos de multiplicidad par y distintas entre sí. || Por ejemplo \(h(x) = (x + 1)^{2}(x - 2)^{4}\). 2 + 4 = 6. Toca en las dos (más aplanada en la de multiplicidad 4). {poly:1;-1:2,2:4}
I: Grado 7; exactamente 5 raíces distintas; al menos una de multiplicidad impar mayor que 1. || Por ejemplo \(h(x) = (x + 3)(x + 1)^{3}(x - 1)(x - 2)(x - 4)\). 3 + 1 + 1 + 1 + 1 = 7. {poly:1;-3:1,-1:3,1:1,2:1,4:1}
I: Grado 8; exactamente 3 raíces distintas; al menos una de multiplicidad par mayor que 4. || Por ejemplo \(h(x) = (x + 2)x^{6}(x - 2)\). 1 + 6 + 1 = 8. Toca muy aplanada en la de multiplicidad 6. {poly:1;-2:1,0:6,2:1}
I: Grado 9; exactamente 6 raíces distintas; al menos dos de multiplicidad 1 y al menos una de multiplicidad par. || Por ejemplo \(h(x) = (x + 4)(x + 2)(x + 1)^{2}(x - 1)(x - 2)^{3}(x - 4)\). 1 + 1 + 2 + 1 + 3 + 1 = 9. {poly:1;-4:1,-2:1,-1:2,1:1,2:3,4:1}
X: Marquen mentalmente la opción correcta (como en las evaluaciones: una sola es correcta).
I: ¿Cuál de los gráficos corresponde a \(f(x) = (x + 5)(x - 1)^2(x - 4)\)? {poly:1;-5:2,1:1,4:1;Opción 1} {poly:1;-5:1,1:2,4:1;Opción 2} {poly:-1;-5:1,1:2,4:1;Opción 3} || **Opción 2**: corta en \(-5\), toca en \(1\), corta en \(4\); grado 4 positivo: los dos extremos hacia arriba.
I: ¿Cuál de los gráficos corresponde a \(g(x) = x(x + 3)^2(x - 5)\)? {poly:1;-3:2,0:1,5:1;Opción 1} {poly:1;-3:1,0:1,5:2;Opción 2} {poly:1;-3:1,0:2,5:1;Opción 3} || **Opción 1**: toca en \(-3\), corta en \(0\) y en \(5\).
I: ¿Cuál de los gráficos corresponde a \(h(x) = x^3(x - 4)^2(x + 2)(x + 5)^4\)? {poly:1;-5:3,-2:1,0:4,4:2;Opción 1} {poly:1;-5:4,-2:1,0:3,4:2;Opción 2} {poly:-1;-5:4,-2:1,0:3,4:2;Opción 3} {poly:1;-5:4,-2:2,0:3,4:1;Opción 4} || **Opción 2**: toca muy aplanada en \(-5\), corta en \(-2\), corta aplanada en \(0\), toca en \(4\); grado 10 positivo.
I: ¿Cuál de los gráficos corresponde a \(h(x) = x^2(x + 4)^4(x - 1)(x - 5)^3\)? {poly:1;-4:4,0:2,1:1,5:3;Opción 1} {poly:1;-4:3,0:2,1:1,5:4;Opción 2} {poly:1;-4:4,0:1,1:2,5:3;Opción 3} {poly:-1;-4:4,0:2,1:1,5:3;Opción 4} || **Opción 1**: toca muy aplanada en \(-4\), toca en \(0\), corta en \(1\), corta aplanada en \(5\); grado 10 positivo.
# int | Todos los temas | Evaluación integradora
> Un **repaso rápido y condensado** de los 5 temas de la Evaluación integradora: sistemas de ecuaciones, función cuadrática, ecuaciones de segundo grado, operaciones combinadas con polinomios y raíces de funciones polinómicas. Para la teoría completa y más práctica de cada tema, mirá el apunte de ese tema. Al final hay **un ejercicio de cada tema, como en la evaluación**, con sus respuestas.
## Sistema de ecuaciones
T: Un sistema de dos ecuaciones con dos incógnitas se puede resolver por **sustitución** (despejar una variable en una ecuación y reemplazarla en la otra), **igualación** (despejar la misma variable en las dos ecuaciones e igualar) o **sumas y restas** (multiplicar las ecuaciones por números convenientes para que, al sumarlas, se cancele una variable).
T: La solución \((x;\ y)\) es el **punto donde se cortan las dos rectas** al graficarlas.
E: por sumas y restas
Q: \(\begin{cases} 2x + y = 9 \\ x - y = 6 \end{cases}\)
P: Sumamos las dos ecuaciones miembro a miembro; el término en \(y\) se cancela: \((2x + y) + (x - y) = 9 + 6\).
P: Queda \(3x = 15\), entonces \(x = 5\).
P: Reemplazamos en la segunda ecuación: \(5 - y = 6\), entonces \(y = -1\).
P: Para graficar despejamos \(y\) en cada ecuación: \(y = -2x + 9\) e \(y = x - 6\). Las dos rectas se cortan en \((5;\ -1)\).
G: x -2..8 y -7..10 | 4:fn -2,9 | 4:fn 1,-6 #2e8b57 | 4:pt 5,-1 (5; -1)
A: \((x;\ y) = (5;\ -1)\)
X: Resuelvan cada sistema por el método que prefieran y grafiquen.
I: \(\begin{cases} x + y = 1 \\ 2x - y = 8 \end{cases}\) || \((x;\ y) = (3;\ -2)\). Rectas: \(y = -x + 1\) e \(y = 2x - 8\). {plot:x -2..6 y -9..4 | 0:fn -1,1 | 0:fn 2,-8 #2e8b57 | 0:pt 3,-2 (3; -2)}
I: \(\begin{cases} 3x - 2y = -1 \\ x + y = 8 \end{cases}\) || \((x;\ y) = (3;\ 5)\). Rectas: \(y = \frac{3}{2}x + \frac{1}{2}\) e \(y = -x + 8\). {plot:x -2..8 y -2..10 | 0:fn 3/2,1/2 | 0:fn -1,8 #2e8b57 | 0:pt 3,5 (3; 5)}
I: \(\begin{cases} 2x + 5y = -4 \\ 3x - y = 11 \end{cases}\) || \((x;\ y) = (3;\ -2)\). Rectas: \(y = -\frac{2}{5}x - \frac{4}{5}\) e \(y = 3x - 11\). {plot:x -2..6 y -8..4 | 0:fn -2/5,-4/5 | 0:fn 3,-11 #2e8b57 | 0:pt 3,-2 (3; -2)}
## Función cuadrática
R: Raíces :: con la fórmula resolvente \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\).
R: Vértice :: \(x_v = \frac{-b}{2a}\) (el promedio de las raíces) e \(y_v = f(x_v)\).
R: Forma canónica :: \(a\,(x - x_v)^2 + y_v\)
R: Forma factorizada :: \(a\,(x - x_1)(x - x_2)\), con \(x_1\) y \(x_2\) las raíces.
E: \(f(x) = x^2 + 2x - 8\)
P: Raíces: \(x = \frac{-2 \pm \sqrt{4 + 32}}{2} = \frac{-2 \pm 6}{2}\), entonces \(x_1 = 2\) y \(x_2 = -4\).
P: Vértice: \(x_v = \frac{-2}{2} = -1\); \(y_v = f(-1) = 1 - 2 - 8 = -9\). \(V = (-1;\ -9)\) y el eje de simetría es \(x = -1\).
P: Forma canónica: \(f(x) = (x + 1)^2 - 9\). Forma factorizada: \(f(x) = (x - 2)(x + 4)\).
P: Ordenada al origen: \(f(0) = -8\). Su punto simétrico respecto del eje es \((-2;\ -8)\).
P: Trazamos la parábola (abre hacia arriba porque \(a = 1 > 0\)).
G: x -5..3 y -10..3 | 1:pt -4,0 (-4; 0) | 1:pt 2,0 (2; 0) | 2:pt -1,-9 V(-1; -9) | 2:vl -1 eje x = -1 | 4:pt 0,-8 (0; -8) | 4:sg 0,-8,-2,-8 | 4:pt -2,-8 (-2; -8) | 5:fn 1,2,-8
A: Raíces \(2\) y \(-4\); \(V = (-1;\ -9)\); canónica \((x + 1)^2 - 9\); factorizada \((x - 2)(x + 4)\).
X: Para cada función, hallen las raíces y el vértice, escríbanla en forma canónica y factorizada, y grafíquenla.
I: \(f(x) = x^{2} - 6x - 7\) || Raíces \(-1\) y \(7\); \(V = (3;\ -16)\); canónica \((x - 3)^2 - 16\); factorizada \((x + 1)(x - 7)\). {plot:x -2..8 y -17..3 | 0:pt -1,0 (-1; 0) | 0:pt 7,0 (7; 0) | 0:pt 3,-16 V(3; -16) | 0:vl 3 eje x = 3 | 0:pt 0,-7 (0; -7) | 0:fn 1,-6,-7}
I: \(f(x) = -x^{2} - 2x + 15\) || Raíces \(-5\) y \(3\); \(V = (-1;\ 16)\); canónica \(-(x + 1)^2 + 16\); factorizada \(-(x + 5)(x - 3)\). {plot:x -6..4 y -3..17 | 0:pt -5,0 (-5; 0) | 0:pt 3,0 (3; 0) | 0:pt -1,16 V(-1; 16) | 0:vl -1 eje x = -1 | 0:pt 0,15 (0; 15) | 0:fn -1,-2,15}
I: \(f(x) = x^{2} + 8x + 12\) || Raíces \(-6\) y \(-2\); \(V = (-4;\ -4)\); canónica \((x + 4)^2 - 4\); factorizada \((x + 6)(x + 2)\). {plot:x -8..1 y -5..13 | 0:pt -6,0 (-6; 0) | 0:pt -2,0 (-2; 0) | 0:pt -4,-4 V(-4; -4) | 0:vl -4 eje x = -4 | 0:pt 0,12 (0; 12) | 0:fn 1,8,12}
## Ecuación de segundo grado
T: En ecuaciones del tipo \(k\cdot x\,(x + m) = (x + n)^2 + c\) hay que **desarrollar** el producto de la izquierda y el **cuadrado del binomio** de la derecha, **pasar todos los términos a un solo miembro** (igualando a 0) y resolver la ecuación con la fórmula resolvente.
T: ¡Ojo! \((x + n)^2 = x^2 + 2nx + n^2\). No es \(x^2 + n^2\).
E: \(3x\,(x + 4) = (x + 1)^2 + 27\)
P: Desarrollamos: \(3x^2 + 12x = x^2 + 2x + 1 + 27\).
P: Pasamos todo a la izquierda: \(2x^2 + 10x - 28 = 0\). Dividiendo por 2: \(x^2 + 5x - 14 = 0\).
P: Resolvemos: \(x = \frac{-5 \pm \sqrt{25 + 56}}{2} = \frac{-5 \pm 9}{2}\).
A: \(x_1 = 2\) y \(x_2 = -7\)
X: Resuelvan cada ecuación.
I: \(2x\,(x + 2) = (x + 3)^2 - 1\) || \(2x^2 + 4x = x^2 + 6x + 8\), queda \(x^2 - 2x - 8 = 0\). Soluciones: \(x_1 = 4\) y \(x_2 = -2\).
I: \(3x\,(x + 2) = (x + 1)^2 + 15\) || \(3x^2 + 6x = x^2 + 2x + 16\), queda \(2x^2 + 4x - 16 = 0\), o sea \(x^2 + 2x - 8 = 0\). Soluciones: \(x_1 = 2\) y \(x_2 = -4\).
I: \(2x\,(x - 4) = (x - 3)^2 + 15\) || \(2x^2 - 8x = x^2 - 6x + 24\), queda \(x^2 - 2x - 24 = 0\). Soluciones: \(x_1 = 6\) y \(x_2 = -4\).
## Operaciones combinadas con polinomios
R: 1 :: Resolver primero las multiplicaciones (incluida la del corchete: primero se suma o resta lo de adentro y después se multiplica por el otro polinomio).
R: 2 :: Resolver la división por Ruffini por separado (se indica con \(:\)).
R: 3 :: Sumar y restar los resultados parciales respetando los signos, y reducir términos semejantes.
E: \(\Big[(x^2 + 2x - 1) + (2x^2 - x + 3)\Big]\cdot(x + 2) - (x^3 + 2x^2 - 5x + 2) : (x - 1)\)
P: Resolvemos el corchete: \((x^2 + 2x - 1) + (2x^2 - x + 3) = 3x^2 + x + 2\).
P: Multiplicamos: \((3x^2 + x + 2)\cdot(x + 2) = 3x^3 + 7x^2 + 4x + 4\).
P: Dividimos por Ruffini: \((x^3 + 2x^2 - 5x + 2) : (x - 1) = x^2 + 3x - 2\) (resto 0). {ruf:1,2,-5,2;1}
P: Combinamos los resultados: \((3x^3 + 7x^2 + 4x + 4) - (x^2 + 3x - 2) = 3x^3 + 6x^2 + x + 6\).
A: \(3x^3 + 6x^2 + x + 6\)
T: **Atención:** cuando la división es exacta (resto 0), lo que se suma o resta con los demás términos es el **cociente** que da Ruffini, **no el dividendo** original.
X: Resuelvan cada operación combinada.
I: \(\Big[(x^2 - x + 4) + (x^2 + 3x - 2)\Big]\cdot(x + 1) - (x^3 - 4x^2 + x + 6) : (x - 2)\) || Corchete: \(2x^2 + 2x + 2\). Producto: \(2x^3 + 4x^2 + 4x + 2\). Ruffini: \(x^2 - 2x - 3\) (resto 0). Resultado: \(2x^3 + 3x^2 + 6x + 5\). {ruf:1,-4,1,6;2}
I: \(\Big[(3x^2 + x - 1) - (x^2 - 2x + 3)\Big]\cdot(x - 2) + (x^3 + x^2 - 5x + 3) : (x - 1)\) || Corchete: \(2x^2 + 3x - 4\). Producto: \(2x^3 - x^2 - 10x + 8\). Ruffini: \(x^2 + 2x - 3\) (resto 0). Resultado: \(2x^3 - 8x + 5\). {ruf:1,1,-5,3;1}
## Raíces de funciones polinómicas
T: El **grado** de una función polinómica es la **suma de las multiplicidades** de todas sus raíces.
R: Raíz simple (multiplicidad 1) :: la curva **corta** el eje \(x\).
R: Raíz de multiplicidad par (2, 4, …) :: la curva **toca** el eje sin cruzarlo.
R: Grado par :: los dos extremos del gráfico van **para el mismo lado**.
R: Grado impar :: los extremos van **en sentidos opuestos**.
T: Además, a mayor grado, más giros (máximos y mínimos) puede tener el gráfico. Una función de grado 4 tiene **como máximo 4 raíces**.
E: ¿Cuál o cuáles de los siguientes gráficos pueden representar una función polinómica de grado 4?
Q: {poly:1;-3:1,0:1,2:1,5:1;Opción a} {poly:1;3:4;Opción b} {poly:1;-4:1,-2:1,0:1,1:1,3:1;Opción c} {poly:1;-3:1,-1:1,0:1,2:1,3:1,4:1;Opción d}
P: a) tiene 4 raíces simples (\(-3\), \(0\), \(2\) y \(5\)): 1 + 1 + 1 + 1 = 4, y los dos extremos van para el mismo lado. **Sí**.
P: b) tiene una sola raíz, \(x = 3\), de multiplicidad 4: toca el eje sin cruzarlo, y los dos extremos van para el mismo lado. **Sí**.
P: c) tiene los extremos en sentidos opuestos: es de grado impar (grado 5). **No**.
P: d) tiene 6 raíces simples: demasiadas raíces y giros para grado 4 (es de grado 6). **No**.
A: a) y b) pueden ser de grado 4.
X: Para cada grupo de gráficos, indiquen cuál o cuáles pueden representar una función polinómica de grado 4.
I: {poly:1;-2:2,1:1,3:1;Opción a} {poly:-1;-3:1,-1:1,2:1;Opción b} {poly:1;-4:1,-2:1,-1:1,1:1,2:1,4:1;Opción c} {poly:-1;-2:1,0:1,2:1,4:1;Opción d} || **a) y d)**. a) toca en \(-2\) (doble) y corta en \(1\) y \(3\): 2 + 1 + 1 = 4. d) tiene 4 raíces simples y los dos extremos hacia abajo. b) es de grado impar y c) tiene 6 raíces.
I: {poly:1;-3:1,-1:1,0:1,2:1,4:1;Opción a} {poly:1;-1:2,2:2;Opción b} {poly:1;0:4;Opción c} {poly:1;-3:3,1:1,3:1;Opción d} || **b) y c)**. b) toca en \(-1\) y en \(2\) (dos raíces dobles): 2 + 2 = 4. c) tiene una sola raíz, \(x = 0\), de multiplicidad 4. a) y d) tienen los extremos en sentidos opuestos: son de grado impar.
## Un ejercicio de cada tema, como en la evaluación
T: Un ejercicio de cada tema, con la misma estructura que la Evaluación integradora. Resolvelos en una hoja mostrando todo el procedimiento y después compará con la solución.
X: Resuelvan cada ejercicio.
I: **Sistema de ecuaciones.** Resuelvan por el método que prefieran y grafiquen: \(\begin{cases} x - 2y = 2 \\ 3x + y = -15 \end{cases}\) || \((x;\ y) = (-4;\ -3)\). Las dos rectas se cortan en ese punto. {plot:x -7..4 y -7..4 | 0:fn 1/2,-1 | 0:fn -3,-15 #2e8b57 | 0:pt -4,-3 (-4; -3)}
I: **Función cuadrática.** Dada \(f(x) = x^2 + 2x - 35\), hallen en forma analítica sus raíces y su vértice, escríbanla en forma canónica y en forma factorizada, y realicen su gráfico. || Raíces \(x = -7\) y \(x = 5\); vértice \((-1;\ -36)\); canónica \((x + 1)^2 - 36\); factorizada \((x + 7)(x - 5)\). {plot:x -9..7 y -38..14 | 0:pt -7,0 (-7; 0) | 0:pt 5,0 (5; 0) | 0:pt -1,-36 V(-1; -36) | 0:vl -1 eje x = -1 | 0:fn 1,2,-35}
I: **Ecuación de segundo grado.** Resuelvan: \(2x\,(x + 6) = (x + 4)^2 + 29\) || \(2x^2 + 12x = x^2 + 8x + 45\), queda \(x^2 + 4x - 45 = 0\). Soluciones: \(x = -9\) y \(x = 5\).
I: **Operación combinada con polinomios.** Resuelvan: \(\Big[(3x^2 - 2x + 1) - (x^2 + 4x - 2)\Big]\cdot(x + 3) + (x^3 + x^2 - 8x - 12) : (x + 2)\) || Corchete: \(2x^2 - 6x + 3\). Producto: \(2x^3 - 15x + 9\). Ruffini: \((x^3 + x^2 - 8x - 12) : (x + 2) = x^2 - x - 6\) (resto 0). Resultado final: \(2x^3 + x^2 - 16x + 3\). {ruf:1,1,-8,-12;-2}
I: **Raíces de funciones polinómicas.** ¿Cuál o cuáles de los siguientes gráficos pueden representar una función polinómica de grado 4? {poly:1;-4:1,-3:1,-1:1,1:1,2:1,4:1;Opción a} {poly:1;-5:1,-3:1,0:1,4:1;Opción b} {poly:1;-4:1,-2:1,0:1,2:1,3:1;Opción c} {poly:1;-3:4;Opción d} || **b) y d)**. b) tiene 4 raíces simples (\(-5\), \(-3\), \(0\) y \(4\)); d) tiene una sola raíz, \(x = -3\), de multiplicidad 4. a) es de grado 6 (demasiados giros para grado 4) y c) es de grado 5 (extremos en sentidos opuestos).
`;
