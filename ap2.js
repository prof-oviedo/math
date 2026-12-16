// Contenido de los apuntes de 2.º año (formato explicado en notes.js)
window.AP2=String.raw`
# nat | Repaso de 1.º año | Números naturales
> Para repasar y practicar los contenidos de **Números Naturales**. Cada tema tiene una explicación paso a paso, un ejemplo resuelto y ejercicios con sus soluciones, para que puedas autocorregirte.
## Múltiplo común menor y divisor común mayor
T: **Múltiplo común menor (M.C.M.):** es el menor de los números que son múltiplos de dos (o más) números a la vez.
T: **Divisor común mayor (D.C.M.):** es el mayor de los números que son divisores de dos (o más) números a la vez.
T: ¿Cómo se calculan? El método más seguro es **factorizar** cada número en producto de números primos:
R: Para el D.C.M. :: se multiplican los factores primos **comunes** a ambos números, cada uno elevado al **menor** exponente con el que aparece.
R: Para el M.C.M. :: se multiplican **todos** los factores primos que aparecen (comunes y no comunes), cada uno elevado al **mayor** exponente con el que aparece.
E: 12 y 30
P: Factorizamos cada número: \(12 = 2^2\cdot 3\) y \(30 = 2\cdot 3\cdot 5\)
P: D.C.M.: tomamos los factores comunes (2 y 3) con el menor exponente: \(2^1\cdot 3^1 = 6\)
P: M.C.M.: tomamos todos los factores (2, 3 y 5) con el mayor exponente: \(2^2\cdot 3\cdot 5 = 60\)
A: D.C.M.(12, 30) = 6 y M.C.M.(12, 30) = 60
X: Calculen el M.C.M. y el D.C.M. de cada par de números.
I: 8 y 12 || D.C.M. 4, M.C.M. 24
I: 9 y 15 || D.C.M. 3, M.C.M. 45
I: 10 y 25 || D.C.M. 5, M.C.M. 50
I: 14 y 21 || D.C.M. 7, M.C.M. 42
I: 16 y 24 || D.C.M. 8, M.C.M. 48
I: 18 y 30 || D.C.M. 6, M.C.M. 90
I: 20 y 45 || D.C.M. 5, M.C.M. 180
I: 22 y 33 || D.C.M. 11, M.C.M. 66
I: 24 y 36 || D.C.M. 12, M.C.M. 72
I: 28 y 42 || D.C.M. 14, M.C.M. 84
I: 32 y 48 || D.C.M. 16, M.C.M. 96
I: 35 y 50 || D.C.M. 5, M.C.M. 350
## Criterios de divisibilidad
T: Un número es **divisible** por otro cuando el resultado de la división es exacto (resto 0). Los criterios permiten saberlo sin tener que dividir:
R: Divisible por 2 :: cuando termina en 0, 2, 4, 6 u 8 (es par).
R: Divisible por 3 :: cuando la suma de todas sus cifras da un múltiplo de 3.
R: Divisible por 5 :: cuando termina en 0 o en 5.
R: Divisible por 6 :: cuando es divisible por 2 y por 3 a la vez.
R: Divisible por 10 :: cuando termina en 0.
E: ¿450 es divisible por 2, 3, 5, 6 y 10?
P: Por 2: termina en 0, entonces **sí** es divisible.
P: Por 3: \(4 + 5 + 0 = 9\), que es múltiplo de 3, entonces **sí** es divisible.
P: Por 5: termina en 0, entonces **sí** es divisible.
P: Por 6: es divisible por 2 y por 3 a la vez, entonces **sí** es divisible.
P: Por 10: termina en 0, entonces **sí** es divisible.
A: 450 es divisible por 2, 3, 5, 6 y 10.
X: Marquen si el número de cada columna es divisible por 2, 3, 5, 6 y/o 10. Cuando terminen, toquen **Corregir**.
DIV: 128:2|243:3|315:3,5|420:2,3,5,6,10|501:3|350:2,5,10|594:2,3,6|715:5|804:2,3,6|990:2,3,5,6,10
X: Para cada número, respondan si es divisible por 2 y por 3, justificando con el criterio correspondiente.
I: ¿El número **2173** es divisible por 2? ¿Y por 3? || Por 2: **no** (termina en 3, no es par). Por 3: **no** (la suma de sus cifras es 13, que no es múltiplo de 3).
I: ¿El número **5490** es divisible por 2? ¿Y por 3? || Por 2: **sí** (termina en 0, es par). Por 3: **sí** (la suma de sus cifras es 18, múltiplo de 3).
I: ¿El número **8116** es divisible por 2? ¿Y por 3? || Por 2: **sí** (termina en 6, es par). Por 3: **no** (la suma de sus cifras es 16, que no es múltiplo de 3).
I: ¿El número **3333** es divisible por 2? ¿Y por 3? || Por 2: **no** (termina en 3, no es par). Por 3: **sí** (la suma de sus cifras es 12, múltiplo de 3).
## Cálculos combinados con números naturales
T: **Jerarquía de las operaciones:** el orden en que se resuelve un cálculo combinado es siempre el mismo.
R: 1° :: lo que está dentro de paréntesis
R: 2° :: potencias y raíces
R: 3° :: multiplicaciones y divisiones, en el orden en que aparecen (de izquierda a derecha)
R: 4° :: sumas y restas, en el orden en que aparecen (de izquierda a derecha)
T: Como trabajamos con **números naturales**, el resultado de cada paso (no sólo el resultado final) siempre tiene que dar un número natural (0, 1, 2, 3…), nunca negativo.
E:
Q: \(150 - 3^2\cdot 4 + 36 : 6 + \sqrt{25} =\)
P: Resolvemos la potencia y la raíz: \(3^2 = 9\) y \(\sqrt{25} = 5\). Nos queda: \(150 - 9\cdot 4 + 36 : 6 + 5\)
P: Resolvemos la multiplicación y la división, en el orden en que aparecen: \(9\cdot 4 = 36\) y \(36 : 6 = 6\). Nos queda: \(150 - 36 + 6 + 5\)
P: Resolvemos las sumas y restas de izquierda a derecha: \(150 - 36 = 114\), \(114 + 6 = 120\), \(120 + 5 = 125\)
A: \(125\)
X: Resuelvan, respetando la jerarquía de las operaciones.
I: \(15 + 6\cdot 3 - 10 : 2 =\) || \(28\)
I: \((20 - 8) : 4 + 3\cdot 5 =\) || \(18\)
I: \(40 : 5 + 2^3 - 6 =\) || \(10\)
I: \(7^2 - 3\cdot 8 + 12 : 4 =\) || \(28\)
I: \((18 + 6) : 8 + 5^2 =\) || \(28\)
I: \(100 - 4^3 + 18 : 3 =\) || \(42\)
I: \(\sqrt{81} + 6\cdot 3 - 10 =\) || \(17\)
I: \(\sqrt[3]{27}\cdot 4 + 15 : 5 =\) || \(15\)
I: \((50 - 20) : 10 + 3^3 - 2^2 =\) || \(26\)
I: \(6^2 : 4 + \sqrt{64} - 5 =\) || \(12\)

# ent | Unidad 1 | Números enteros
> Para repasar y practicar los contenidos de **Números Enteros**. Cada tema tiene una explicación paso a paso, un ejemplo resuelto y ejercicios con sus soluciones, para que puedas autocorregirte.
## Números enteros en situaciones de la vida cotidiana
T: Muchas situaciones de la vida real se representan con números enteros (positivos y negativos). Antes de resolver, hay que **traducir** cada dato de la situación a un número con su signo correspondiente:
R: Deuda, lo que falta pagar :: número negativo
R: Pago, depósito, cobro (a favor) :: número positivo
R: Compra, gasto, interés, descuento en contra :: se resta (negativo)
R: Profundidad bajo el nivel del mar :: número negativo
R: Ascenso / subida :: número positivo
R: Descenso / bajada :: número negativo
R: Temperatura bajo cero :: número negativo
T: Una vez traducida toda la situación, se escribe todo en **un solo cálculo** y se resuelve respetando la jerarquía de las operaciones.
E:
Q: Pedro tiene una deuda de $1.800. Cobra 3 sueldos de $1.200 cada uno, pero le descuentan $40 por cada uno en concepto de aportes. Compra un celular de $3.500. ¿Cuánto dinero tiene al final?
P: Traducimos cada dato: deuda inicial \(-1800\); 3 sueldos a favor \(+3\cdot 1200\); descuento en contra \(-3\cdot 40\); compra en contra \(-3500\).
P: Planteamos un solo cálculo: \(-1800 + 3\cdot 1200 - 3\cdot 40 - 3500 =\)
P: Resolvemos las multiplicaciones: \(3\cdot 1200 = 3600\) y \(3\cdot 40 = 120\). Nos queda: \(-1800 + 3600 - 120 - 3500\)
P: Resolvemos de izquierda a derecha: \(-1800 + 3600 = 1800\), \(1800 - 120 = 1680\), \(1680 - 3500 = -1820\)
A: \(-1820\): Pedro queda debiendo $1.820.
X: Planteen cada situación en un solo cálculo y resuelvan.
I: Ana debe $1.600. Cobra 4 sueldos de $900 cada uno, con un descuento de $30 por cada uno. Compra una campera de $2.100. ¿Cuánto dinero tiene al final? || \(-1600 + 4\cdot 900 - 4\cdot 30 - 2100 = -220\). Ana queda debiendo $220.
I: Un pez se encuentra a 12 m bajo el nivel del mar. Baja 4 m, luego sube 9 m y vuelve a bajar 3 m. ¿A qué profundidad respecto del nivel del mar se encuentra al final? || \(-12 - 4 + 9 - 3 = -10\). Queda a 10 m bajo el nivel del mar.
I: La temperatura en una ciudad era de −3 °C. Durante el día subió 7 °C, por la noche bajó 9 °C y luego volvió a subir 2 °C. ¿Cuál es la temperatura final? || \(-3 + 7 - 9 + 2 = -3\). La temperatura final es −3 °C.
I: Un ascensor se encuentra en el subsuelo 2. Sube 5 pisos, baja 3 pisos y vuelve a subir 4 pisos. ¿En qué piso queda? || \(-2 + 5 - 3 + 4 = 4\). Queda en el piso 4.
I: Martín debe $2.800. Realiza 3 pagos de $1.000 cada uno, con un interés de $50 por cada uno. Compra un libro de $600 y una mochila de $900. ¿Cuánto dinero tiene al final? || \(-2800 + 3\cdot 1000 - 3\cdot 50 - 600 - 900 = -1450\). Martín queda debiendo $1.450.
I: Un grupo de montañistas se encuentra a 150 m de altura respecto del campamento base. Asciende 80 m, desciende 120 m y vuelve a ascender 60 m. ¿A qué altura respecto del campamento queda? || \(150 + 80 - 120 + 60 = 170\). Queda a 170 m sobre el campamento.
## Potencias y raíces de números enteros
H: Signo de una potencia de base negativa
R: Exponente par :: el resultado es **positivo**. Ej.: \((-2)^4 = 16\)
R: Exponente impar :: el resultado es **negativo**. Ej.: \((-2)^3 = -8\)
H: Signo de una raíz de radicando negativo
R: Índice impar :: la raíz existe y es **negativa**. Ej.: \(\sqrt[3]{-8} = -2\)
R: Índice par :: la raíz **no existe** en los números enteros (no hay ningún entero que, elevado a un exponente par, dé negativo).
H: Propiedades que permiten resolver más rápido
R: Potencia de potencia :: \(\left[a^m\right]^n = a^{m\cdot n}\) (se multiplican los exponentes)
R: Producto de potencias de igual base :: \(a^m\cdot a^n = a^{m+n}\) (se suman los exponentes)
R: Cociente de potencias de igual base :: \(a^m : a^n = a^{m-n}\) (se restan los exponentes)
R: Raíz de un producto :: \(\sqrt{a\cdot b} = \sqrt{a}\cdot\sqrt{b}\) (raíz de cada factor por separado)
H: Simplificación de radicales (índice con exponente)
T: Cuando el índice de la raíz y el exponente del radicando tienen un divisor común, se pueden **dividir los dos por ese mismo número** sin que cambie el resultado de la raíz (se obtiene una raíz equivalente, de índice y exponente más chicos).
R: Caso particular más útil :: si el índice **divide exactamente** al exponente, la raíz desaparece y queda directamente una potencia: \(\sqrt[4]{a^8} = a^2\) (dividimos índice y exponente por 4).
R: Caso general :: si no divide exactamente pero igual tienen un divisor en común, la raíz se reduce a una más simple: \(\sqrt[6]{a^4} = \sqrt[3]{a^2}\) (dividimos índice y exponente por 2).
T: **Atención con el signo:** si el índice de la raíz es **par**, el resultado siempre tiene que dar positivo (o cero). Conviene calcular primero el signo de la potencia de base negativa (ver tabla de arriba) y recién después aplicar este atajo.
E: una propiedad en cada paso
P: Producto de potencias de igual base: \((-2)^3\cdot(-2)^2 = (-2)^{3+2} = (-2)^5 = -32\)
P: Potencia de potencia: \(\left[(-3)^2\right]^3 = (-3)^{2\cdot 3} = (-3)^6 = 729\)
P: Cociente de potencias de igual base: \((-2)^7 : (-2)^4 = (-2)^{7-4} = (-2)^3 = -8\)
P: Raíz de un producto: \(\sqrt[3]{(-8)\cdot(-27)} = \sqrt[3]{-8}\cdot\sqrt[3]{-27} = (-2)\cdot(-3) = 6\)
P: Simplificación de índice y exponente: en \(\sqrt[4]{(-2)^7\cdot(-2)}\) primero sumamos los exponentes de igual base: \((-2)^7\cdot(-2)^1 = (-2)^8\). Como el índice 4 divide exactamente al exponente 8 (8 : 4 = 2), la raíz se transforma directamente en una potencia: \(\sqrt[4]{(-2)^8} = (-2)^2 = 4\)
X: Resuelvan aplicando el signo correspondiente, las propiedades y la simplificación de índice y exponente cuando sea posible.
I: \((-2)^2\cdot(-2)^3 =\) || \(-32\)
I: \((-3)^3\cdot(-3)^2 =\) || \(-243\)
I: \(\left[(-2)^3\right]^2 =\) || \(64\)
I: \(\left[(-4)^2\right]^3 =\) || \(4096\)
I: \((-2)^8 : (-2)^5 =\) || \(-8\)
I: \((-3)^7 : (-3)^4 =\) || \(-27\)
I: \(\sqrt[3]{-27\cdot(-8)} =\) || \(6\)
I: \(\sqrt[4]{16\cdot 81} =\) || \(6\)
I: \(\sqrt[4]{(-3)^4\cdot(-3)^4} =\) || \(9\)
I: \(\sqrt[5]{(-2)^5\cdot(-2)^5} =\) || \(4\)
## Cálculos combinados con números enteros
T: **Jerarquía de las operaciones:** el orden en que se resuelve un cálculo combinado es siempre el mismo.
R: 1° :: lo que está dentro de paréntesis o corchetes
R: 2° :: potencias y raíces
R: 3° :: multiplicaciones y divisiones, en el orden en que aparecen (de izquierda a derecha)
R: 4° :: sumas y restas, en el orden en que aparecen (de izquierda a derecha)
T: A diferencia de los números naturales, ahora trabajamos con **números enteros**: los resultados parciales **sí pueden dar negativos** en cualquier paso del cálculo. Solo hay que prestar atención al signo en cada operación (producto y cociente de signos iguales da positivo; de signos distintos da negativo).
E:
Q: \(\sqrt[3]{-64}\cdot\sqrt[3]{-8} + \left[(-3)^2\right]^2 : \left[(-3)^2\right] + 15\cdot 2 : 6 =\)
P: Resolvemos las raíces: \(\sqrt[3]{-64} = -4\) y \(\sqrt[3]{-8} = -2\)
P: Resolvemos las potencias (potencia de potencia): \(\left[(-3)^2\right]^2 = (-3)^4 = 81\) y \(\left[(-3)^2\right] = 9\). Nos queda: \((-4)\cdot(-2) + 81 : 9 + 15\cdot 2 : 6\)
P: Resolvemos multiplicaciones y divisiones, de izquierda a derecha: \((-4)\cdot(-2) = 8\), \(81 : 9 = 9\), \(15\cdot 2 = 30\), \(30 : 6 = 5\). Nos queda: \(8 + 9 + 5\)
P: Resolvemos las sumas: \(8 + 9 = 17\), \(17 + 5 = 22\)
A: \(22\)
X: Resuelvan, respetando la jerarquía de las operaciones y utilizando propiedades cuando sea posible.
I: \(\sqrt[3]{-8}\cdot\sqrt[3]{-1} + \left[(-2)^2\right]^3 : \left[(-2)^2\right]^2 + 10\cdot 3 : 6 =\) || \(11\)
I: \(\sqrt[4]{(-2)^5\cdot(-2)^3} + \sqrt[3]{(-5)^6} =\) || \(29\)
I: \(\sqrt[3]{-125}\cdot\sqrt[3]{-27} + \left[(-3)^3\right]^2 : \left[(-3)^3\right] + 12\cdot 4 : 8 =\) || \(-6\)
I: \(\sqrt[5]{(-2)^7\cdot(-2)^3} + \sqrt[3]{(-3)^6} =\) || \(13\)
I: \(\sqrt[3]{-1}\cdot\sqrt[3]{-343} + \left[(-4)^2\right]^2 : \left[(-4)^2\right] + 18\cdot 2 : 4 =\) || \(32\)
I: \(\sqrt[4]{(-3)^3\cdot(-3)} + \sqrt[3]{(-6)^3} =\) || \(-3\)
I: \(\sqrt[3]{-8}\cdot\sqrt[3]{-64} + \left[(-2)^4\right]^3 : \left[(-2)^4\right]^2 + 20\cdot 3 : 5 =\) || \(36\)
I: \(\sqrt[5]{(-2)^4\cdot(-2)^6} + \sqrt[3]{(-1)^9} =\) || \(3\)

# eal | Unidad 2 | Expresiones algebraicas
> Para repasar y practicar **expresiones algebraicas**: cómo clasificarlas, cómo reducir términos semejantes, cómo sumarlas y restarlas, cómo multiplicarlas y dividirlas, cómo resolver cálculos combinados y cómo desarrollar el cuadrado de un binomio. Cada tema tiene una explicación paso a paso, un ejemplo resuelto y ejercicios con sus soluciones.
## Clasificación de expresiones algebraicas
T: Una expresión algebraica combina números y letras (variables) con las operaciones básicas. Cada parte que está separada por un + o un − se llama **término**. Según la cantidad de términos, se clasifica así:
R: 1 término :: monomio
R: 2 términos :: binomio
R: 3 términos :: trinomio
R: 4 términos :: cuatrinomio
R: 2 o más términos (en general) :: polinomio
E: clasificar
Q: \(7x^{3} - 2x^{2} + 5x - 9\)
P: Contamos los términos separados por + o −: \(7x^{3}\), \(-2x^{2}\), \(5x\), \(-9\).
P: Son 4 términos.
A: es un cuatrinomio.
X: Clasificá cada expresión algebraica.
I: \(4x^{2} - 9\) || binomio
I: \(-6a^{3}b^{2}\) || monomio
I: \(2x^{3} + x^{2} - 5x + 7\) || cuatrinomio
I: \(x^{2} - 3x + 1\) || trinomio
## Términos semejantes
T: Dos términos son **semejantes** cuando tienen exactamente la misma parte literal (la misma letra con el mismo exponente). Para reducir una expresión a su mínima expresión, sumamos o restamos los **coeficientes** de los términos semejantes y dejamos la parte literal sin tocar.
E: reducir
Q: \(7x^{2} - 3x^{2} + 4x - x\)
P: Agrupamos los términos semejantes: \((7x^{2} - 3x^{2}) + (4x - x)\).
P: Sumamos o restamos los coeficientes de cada grupo: \(7 - 3 = 4\) y \(4 - 1 = 3\).
A: \(4x^{2} + 3x\)
X: Reducí cada expresión a su mínima expresión.
I: \(8x^{2} - 5x^{2} + 3x + 2x\) || \(3x^{2} + 5x\)
I: \(9a - 3a + 5b - 2b\) || \(6a + 3b\)
I: \(6x^{2} + 2x - 7x + 2x^{2}\) || \(8x^{2} - 5x\)
I: \(11m - 4m - 6n + n\) || \(7m - 5n\)
## Suma y resta de expresiones algebraicas
T: Para sumar o restar dos expresiones algebraicas, agrupamos y reducimos los términos semejantes. **Atención en la resta:** el signo menos que está delante del segundo paréntesis **cambia el signo de todos los términos** que están adentro.
E: suma
Q: \((5x^{2} + 3x - 2) + (2x^{2} - 5x + 4)\)
P: Como es una suma, mantenemos todos los signos y agrupamos los términos semejantes: \((5x^{2} + 2x^{2}) + (3x - 5x) + (-2 + 4)\).
P: Resolvemos cada grupo: \(5x^{2} + 2x^{2} = 7x^{2}\), \(3x - 5x = -2x\), \(-2 + 4 = 2\).
A: \(7x^{2} - 2x + 2\)
E: resta
Q: \((7x^{2} + 5x - 1) - (3x^{2} + 2x - 6)\)
P: El menos cambia el signo de todo el segundo paréntesis: \(7x^{2} + 5x - 1 - 3x^{2} - 2x + 6\).
P: Agrupamos los semejantes: \((7x^{2} - 3x^{2}) + (5x - 2x) + (-1 + 6)\).
A: \(4x^{2} + 3x + 5\)
X: Resolvé las siguientes sumas y restas.
I: \((6x^{2} + 4x - 3) + (2x^{2} - x + 5)\) || \(8x^{2} + 3x + 2\)
I: \((9x^{2} - 2x + 6) + (3x^{2} + 5x - 4)\) || \(12x^{2} + 3x + 2\)
I: \((10x^{2} - 4x + 8) - (4x^{2} - 6x + 3)\) || \(10x^{2} - 4x + 8 - 4x^{2} + 6x - 3 = 6x^{2} + 2x + 5\)
I: \((8x^{2} + x - 2) - (5x^{2} - 4x + 7)\) || \(8x^{2} + x - 2 - 5x^{2} + 4x - 7 = 3x^{2} + 5x - 9\)
## Multiplicación y división de expresiones algebraicas
T: Para **multiplicar** un monomio por un polinomio, aplicamos la propiedad distributiva: multiplicamos el monomio por cada término del polinomio, respetando la regla de los signos. Las potencias de x se multiplican **sumando los exponentes**.
T: Para **dividir** un polinomio por un monomio, dividimos cada término del polinomio por el monomio. Las potencias de x se dividen **restando los exponentes**.
E: multiplicación
Q: \(-3x\cdot (2x^{2} - 4x + 6)\)
P: Multiplicamos \(-3x\) por cada término: \((-3x)\cdot (2x^{2}) = -6x^{3}\), \((-3x)\cdot (-4x) = 12x^{2}\), \((-3x)\cdot 6 = -18x\).
A: \(-6x^{3} + 12x^{2} - 18x\)
E: división
Q: \((12x^{3} - 8x^{2} + 4x) : (4x)\)
P: Dividimos cada término por \(4x\): \(12x^{3} : 4x = 3x^{2}\), \(-8x^{2} : 4x = -2x\), \(4x : 4x = 1\).
A: \(3x^{2} - 2x + 1\)
X: Resolvé las siguientes multiplicaciones y divisiones.
I: \(5x\cdot (3x^{2} - 2x + 1)\) || \(15x^{3} - 10x^{2} + 5x\)
I: \(-2x\cdot (4x^{2} + 3x - 5)\) || \(-8x^{3} - 6x^{2} + 10x\)
I: \((18x^{3} - 12x^{2} + 6x) : (6x)\) || \(3x^{2} - 2x + 1\)
I: \((20x^{3} + 15x^{2} - 10x) : (-5x)\) || \(-4x^{2} - 3x + 2\)
## Cálculos combinados
T: Cuando un cálculo combina multiplicaciones, divisiones, sumas y restas, primero resolvemos las **multiplicaciones y divisiones** (en el orden en que aparecen), y recién al final sumamos o restamos los resultados, reduciendo los términos semejantes.
E: cálculo combinado
Q: \((16x^{3} - 8x^{2}) : (4x) + 3x\cdot (x - 2)\)
P: Resolvemos la división: \((16x^{3} - 8x^{2}) : 4x = 4x^{2} - 2x\).
P: Resolvemos la multiplicación: \(3x\cdot (x - 2) = 3x^{2} - 6x\).
P: Sumamos y reducimos los términos semejantes: \((4x^{2} - 2x) + (3x^{2} - 6x) = 7x^{2} - 8x\).
A: \(7x^{2} - 8x\)
X: Resolvé los siguientes cálculos combinados.
I: \((10x^{3} + 5x^{2}) : (5x) + 2x\cdot (x + 3)\) || \((2x^{2} + x) + (2x^{2} + 6x) = 4x^{2} + 7x\)
I: \(4x\cdot (2x - 1) - (9x^{3} - 6x^{2}) : (3x)\) || \((8x^{2} - 4x) - (3x^{2} - 2x) = 5x^{2} - 2x\)
I: \((21x^{3} - 14x^{2}) : (7x) + 3x\cdot (2x - 1)\) || \((3x^{2} - 2x) + (6x^{2} - 3x) = 9x^{2} - 5x\)
I: \(5x\cdot (3x + 2) - (16x^{3} + 8x^{2}) : (4x)\) || \((15x^{2} + 10x) - (4x^{2} + 2x) = 11x^{2} + 8x\)
## Cuadrado de un binomio
T: El cuadrado de un binomio es multiplicar ese binomio **por sí mismo**. Se resuelve aplicando la propiedad distributiva dos veces: multiplicamos cada término del primer binomio por cada término del segundo.
R: \((a + b)\cdot (a + b)\) :: \(a^{2} + 2ab + b^{2}\)
R: \((a - b)\cdot (a - b)\) :: \(a^{2} - 2ab + b^{2}\)
E: cuadrado de un binomio
Q: \((x + 4)\cdot (x + 4)\)
P: Multiplicamos cada término del primer binomio por cada término del segundo: \(x\cdot x = x^{2}\), \(x\cdot 4 = 4x\), \(4\cdot x = 4x\), \(4\cdot 4 = 16\).
P: Sumamos todo y reducimos los términos semejantes: \(x^{2} + 4x + 4x + 16 = x^{2} + 8x + 16\).
A: \(x^{2} + 8x + 16\)
X: Desarrollá cada cuadrado de un binomio.
I: \((x + 3)\cdot (x + 3)\) || \(x^{2} + 6x + 9\)
I: \((x - 5)\cdot (x - 5)\) || \(x^{2} - 10x + 25\)
I: \((x + 6)\cdot (x + 6)\) || \(x^{2} + 12x + 36\)
I: \((x - 8)\cdot (x - 8)\) || \(x^{2} - 16x + 64\)
# ecz | Unidad 2 | Ecuaciones en Z
> Para repasar y practicar cómo **plantear y resolver ecuaciones**. Cada tema tiene una explicación paso a paso, ejemplos resueltos y ejercicios con sus soluciones, para que puedas autocorregirte.
## Plantear ecuaciones a partir de un problema
T: Para plantear un problema como ecuación, primero hay que elegir una letra (generalmente \(x\)) para representar el dato que no conocemos, y después **traducir** cada frase del enunciado a lenguaje matemático:
R: “el siguiente de un número” :: \(x + 1\)
R: “un número disminuido / aumentado en n” :: \(x - n\) / \(x + n\)
R: “el doble, triple, cuádruple… de un número” :: \(2x,\ 3x,\ 4x\ldots\)
R: “la edad que tenía hace n años” :: \(x - n\)
R: “la edad que tendrá dentro de n años” :: \(x + n\)
R: “cuesta $k más que…” :: se suma k al precio de referencia
T: Una vez traducidas las dos partes que el problema dice que son iguales, se arma la ecuación con un signo = en el medio y se resuelve.
E:
Q: El séxtuplo de un número, disminuido en 10, es igual al quíntuplo del siguiente de ese número. ¿Cuál es el número?
P: Llamamos \(x\) al número buscado.
P: Traducimos: “el séxtuplo de un número, disminuido en 10” \(= 6x - 10\). “El siguiente de ese número” \(= x + 1\), y su quíntuplo \(= 5\cdot(x + 1)\).
P: Planteamos la ecuación: \(6x - 10 = 5\cdot(x + 1)\)
P: Resolvemos. Distribuimos el 5: \(6x - 10 = 5x + 5\). Agrupamos los términos con \(x\) de un lado y los números del otro: \(6x - 5x = 5 + 10\), entonces \(x = 15\)
A: el número es 15.
X: Planteen la ecuación para cada problema y resuelvan.
I: El cuádruple de un número, disminuido en 6, es igual al triple del siguiente de ese número. ¿Cuál es el número? || \(4x - 6 = 3\cdot(x + 1)\), entonces \(x = 9\)
I: El séxtuplo de la edad que tenía Martín hace 5 años es igual al quíntuplo de la que tendrá dentro de 4 años. ¿Qué edad tiene hoy? || \(6\cdot(x - 5) = 5\cdot(x + 4)\), entonces \(x = 50\). Tiene 50 años.
I: En un kiosco se vendieron 250 alfajores simples, 180 dobles y 60 triples, por un total de $446.000. El doble cuesta $150 más que el simple, y el triple cuesta $300 más que el doble. ¿Cuánto cuesta cada uno? || \(250x + 180\cdot(x + 150) + 60\cdot(x + 450) = 446000\), entonces \(x = 800\). Simple $800, doble $950, triple $1.250.
I: El triple del siguiente de un número es igual al doble de ese número, aumentado en 15. ¿Cuál es el número? || \(3\cdot(x + 1) = 2x + 15\), entonces \(x = 12\)
I: El cuádruple de la edad que tenía Sofía hace 3 años es igual al triple de la que tendrá dentro de 2 años. ¿Qué edad tiene hoy? || \(4\cdot(x - 3) = 3\cdot(x + 2)\), entonces \(x = 18\). Tiene 18 años.
## Resolver distintos tipos de ecuaciones
T: Sea cual sea el tipo de ecuación, la idea general es siempre la misma: hacer **los mismos cambios de los dos lados** de la igualdad hasta dejar a la \(x\) sola de un lado.
H: A. Ecuaciones lineales con distribución
T: Se distribuye el número que multiplica al paréntesis, se agrupan los términos con \(x\) de un lado y los números del otro, y se divide.
E:
Q: \(-5\cdot(x - 1) = 6\cdot(x + 11) - 6\)
P: Distribuimos: \(-5x + 5 = 6x + 66 - 6\). Nos queda: \(-5x + 5 = 6x + 60\)
P: Agrupamos: \(-5x - 6x = 60 - 5\), entonces \(-11x = 55\)
P: Despejamos \(x\): \(x = 55 : (-11) = -5\)
A: \(x = -5\)
H: B. Ecuaciones con raíz cuadrada
T: Primero se **despeja la raíz**, dejándola sola de un lado. Después se elevan al cuadrado los dos miembros (eso “cancela” la raíz) y se termina de despejar la \(x\).
E:
Q: \(\sqrt{x + 33} - 9 = -4\)
P: Despejamos la raíz: \(\sqrt{x + 33} = -4 + 9 = 5\)
P: Elevamos al cuadrado los dos miembros: \(x + 33 = 5^2 = 25\)
P: Despejamos \(x\): \(x = 25 - 33 = -8\)
A: \(x = -8\)
H: C. Ecuaciones con cuadrado de binomio, potencia 0 y raíz
T: Conviene resolver primero todo lo que es solamente numérico (potencias, raíces). Recordar que **cualquier número distinto de 0, elevado a la 0, da 1**. Después se despeja \((x + a)^2\) y, al sacar la raíz cuadrada para despejar \(x\), hay que considerar **las dos soluciones** (una positiva y una negativa).
E:
Q: \((x + 2)^2 + 3 = 5^2\cdot(-7)^0 + \sqrt{9}\)
P: Resolvemos la parte numérica: \(5^2 = 25\), \((-7)^0 = 1\), \(\sqrt{9} = 3\). Nos queda: \((x + 2)^2 + 3 = 25\cdot 1 + 3 = 28\)
P: Despejamos el cuadrado: \((x + 2)^2 = 28 - 3 = 25\)
P: Sacamos raíz cuadrada a los dos lados (dos soluciones posibles): \(x + 2 = 5\) o \(x + 2 = -5\)
A: \(x = 3\) o \(x = -7\)
H: D. Diferencia de cuadrados: \((x + a)^2 - x^2\)
T: Al desarrollar \((x + a)^2 = x^2 + 2\cdot a\cdot x + a^2\) y restarle \(x^2\), el término \(x^2\) se cancela y queda una ecuación lineal común.
E:
Q: \((x + 4)^2 - x^2 = 2\cdot(3x + 12)\)
P: Desarrollamos el cuadrado del binomio: \((x + 4)^2 = x^2 + 8x + 16\). Nos queda: \(x^2 + 8x + 16 - x^2 = 2\cdot(3x + 12)\)
P: Se cancela \(x^2\): \(8x + 16 = 6x + 24\)
P: Agrupamos y despejamos: \(8x - 6x = 24 - 16\), entonces \(2x = 8\) y \(x = 4\)
A: \(x = 4\)
X: Resuelvan cada ecuación.
I: \(5\cdot(x - 2) = 3\cdot(x + 4) + 2\) || \(x = 12\)
I: \(-2\cdot(x + 3) = -5\cdot(x - 6) - 9\) || \(x = 9\)
I: \(\sqrt{x + 15} - 4 = 6\) || \(x = 85\)
I: \(\sqrt{x + 40} - 5 = -2\) || \(x = -31\)
I: \((x + 1)^2 + 2 = 4^2\cdot(-3)^0 + \sqrt{4}\) || \(x = 3\) o \(x = -5\)
I: \((x + 3)^2 + 5 = 3^2\cdot(-5)^0 + \sqrt{25}\) || \(x = 0\) o \(x = -6\)
I: \((x + 6)^2 - x^2 = 4\cdot(2x + 6)\) || \(x = -3\)
I: \((x + 6)^2 - x^2 = 2\cdot(5x + 25)\) || \(x = 7\)

# rac1 | Unidad 3 | Números racionales I
> Para repasar y practicar los contenidos de **números racionales**: fracciones equivalentes, pasaje de expresión decimal a fracción, aproximación, notación científica y orden. Cada tema tiene una explicación paso a paso, un ejemplo resuelto y ejercicios con sus soluciones.
## Fracciones equivalentes
T: Dos fracciones son **equivalentes** cuando representan la misma parte de un entero. Para obtener una fracción equivalente a otra, se multiplican (o se dividen) el numerador y el denominador por el **mismo número**.
E:
Q: Completar: \(\frac{3}{4} = \frac{\square}{12} = \frac{9}{\square}\)
P: Para pasar de 4 a 12 hay que multiplicar por 3, así que multiplicamos también el numerador por 3: \(3\cdot 3 = 9\). Entonces \(\frac{3}{4} = \frac{9}{12}\)
P: En la segunda fracción el numerador ya es 9 (multiplicamos por 3), así que el denominador también se multiplica por 3: \(4\cdot 3 = 12\)
A: \(\frac{3}{4} = \frac{9}{12} = \frac{9}{12}\)
X: Completen con un número para que las fracciones sean equivalentes.
I: \(\frac{3}{5} = \frac{\square}{20} = \frac{15}{\square}\) || 12 y 25
I: \(\frac{2}{7} = \frac{6}{\square} = \frac{\square}{35}\) || 21 y 10
I: \(\frac{5}{6} = \frac{\square}{18} = \frac{20}{\square}\) || 15 y 24
I: \(\frac{4}{11} = \frac{12}{\square} = \frac{\square}{44}\) || 33 y 16
I: \(\frac{7}{9} = \frac{\square}{27} = \frac{28}{\square}\) || 21 y 36
## Pasaje de expresión decimal a fracción
T: Según el tipo de expresión decimal, la fracción correspondiente se arma de una manera distinta:
R: Exacta :: el número completo sin la coma, dividido por un 1 seguido de tantos ceros como cifras decimales tenga.
R: Periódica pura :: el número sin la coma, dividido por tantos 9 como cifras tenga el período.
R: Periódica mixta :: el número completo sin la coma, menos la parte no periódica, dividido por tantos 9 como cifras periódicas y tantos 0 como cifras no periódicas (después de la coma).
E: exacta
Q: \(0,75\)
P: \(0,75 = \frac{75}{100} = \frac{3}{4}\) (simplificando entre 25)
A: \(\frac{3}{4}\)
E: periódica pura
Q: \(0,\overset{\frown}{4}\)
P: \(0,\overset{\frown}{4} = \frac{4}{9}\) (un solo 9 porque el período tiene una sola cifra)
A: \(\frac{4}{9}\)
E: periódica mixta
Q: \(0,1\overset{\frown}{6}\): la parte no periódica es “1” y la periódica es “6”.
P: Numerador: \(16 - 1 = 15\)
P: Denominador: un 9 (una cifra periódica) seguido de un 0 (una cifra no periódica) \(= 90\)
A: \(0,1\overset{\frown}{6} = \frac{15}{90} = \frac{1}{6}\) (simplificando entre 15)
X: Escriban la fracción que corresponde a cada expresión decimal.
I: Exacta: \(0,125 =\) || \(\frac{1}{8}\)
I: Exacta: \(3,5 =\) || \(\frac{7}{2}\)
I: Exacta: \(0,04 =\) || \(\frac{1}{25}\)
I: Periódica pura: \(0,\overset{\frown}{2} =\) || \(\frac{2}{9}\)
I: Periódica pura: \(0,\overset{\frown}{8} =\) || \(\frac{8}{9}\)
I: Periódica mixta: \(0,2\overset{\frown}{3} =\) || \(\frac{7}{30}\)
I: Periódica mixta: \(0,5\overset{\frown}{6} =\) || \(\frac{17}{30}\)
## Aproximación: truncamiento y redondeo
T: **Truncar** una expresión decimal a cierta posición es “cortarla” ahí, sin modificar ninguna cifra. **Redondear** una expresión decimal a cierta posición es mirar la cifra siguiente: si es 5 o más, la cifra anterior aumenta en 1; si es menor que 5, queda igual.
E:
Q: \(\frac{7}{9} = 0,777\ldots\) (periódico)
P: Truncamiento a los décimos: se corta después del primer decimal: \(0,7\)
P: Redondeo a los centésimos: se mira la tercera cifra decimal (7), que es mayor o igual que 5, entonces el segundo decimal sube de 7 a 8: \(0,78\)
A: truncamiento \(0,7\); redondeo \(0,78\)
X: Para cada fracción, escriban la expresión decimal, la aproximación por truncamiento a los décimos y por redondeo a los centésimos.
I: \(\frac{5}{6}\) || \(0,8333\ldots\) · truncamiento (décimos) \(0,8\) · redondeo (centésimos) \(0,83\)
I: \(\frac{17}{7}\) || \(2,4286\ldots\) · truncamiento (décimos) \(2,4\) · redondeo (centésimos) \(2,43\)
## Notación científica
T: Un número está en **notación científica** cuando se escribe como \(a\cdot 10^n\), con \(1 \le a < 10\). Para multiplicar o dividir números en notación científica, se multiplican (o dividen) las partes decimales entre sí, y se suman (o restan) los exponentes de las potencias de 10.
E:
Q: \(\frac{450\,000\cdot 0,0002}{0,003\cdot 3\,000}\)
P: Escribimos cada número en notación científica: \(450\,000 = 4,5\cdot 10^5\), \(0,0002 = 2\cdot 10^{-4}\), \(0,003 = 3\cdot 10^{-3}\), \(3\,000 = 3\cdot 10^3\)
P: Numerador: \(4,5\cdot 2 = 9\) y \(10^5\cdot 10^{-4} = 10^1\), queda \(9\cdot 10^1\)
P: Denominador: \(3\cdot 3 = 9\) y \(10^{-3}\cdot 10^3 = 10^0\), queda \(9\cdot 10^0 = 9\)
A: \(9\cdot 10^1 : 9 = 1\cdot 10^1\) (= 10)
X: Escriban cada número en notación científica y resuelvan.
I: \(\frac{240\,000\,000\cdot 0,0002}{0,00004\cdot 300\,000} =\) || \(4\cdot 10^3\) (= 4.000)
I: \(\frac{(0,0003)^2\cdot 8\,000\,000}{\sqrt{4\,000\,000}} =\) || \(3,6\cdot 10^{-4}\) (= 0,00036)
## Orden de números racionales
T: Para ordenar números racionales conviene pasarlos todos a la **misma forma** (por ejemplo, expresión decimal) para poder compararlos. Hay que recordar que, entre dos números negativos, es **menor** el que tiene mayor valor absoluto (está “más a la izquierda” en la recta numérica).
E:
Q: Ordenar de menor a mayor: \(\frac{1}{2}\ ;\ -\frac{3}{4}\ ;\ 0,3\ ;\ -2\ ;\ \frac{5}{8}\ ;\ -0,6\ ;\ 1\)
P: Pasamos todos a decimal: \(0,5\ ;\ -0,75\ ;\ 0,3\ ;\ -2\ ;\ 0,625\ ;\ -0,6\ ;\ 1\)
P: Ordenamos los negativos (el de mayor valor absoluto es el menor) y después los positivos (de menor a mayor).
A: \(-2 < -\frac{3}{4} < -0,6 < 0,3 < \frac{1}{2} < \frac{5}{8} < 1\)
X: Ordenen de menor a mayor los siguientes números racionales.
I: \(\frac{2}{3}\ ;\ -\frac{1}{4}\ ;\ -0,8\ ;\ \frac{3}{10}\ ;\ -\frac{5}{2}\ ;\ 0,15\ ;\ -1\) || \(-\frac{5}{2} < -1 < -0,8 < -\frac{1}{4} < 0,15 < \frac{3}{10} < \frac{2}{3}\)

# rac2 | Unidad 3 | Números racionales II
> Para repasar y practicar **cálculos combinados** con números racionales y las **propiedades de la potenciación y la radicación**. Cada tema tiene una explicación paso a paso, ejemplos resueltos y ejercicios con sus soluciones.
## Cálculos combinados con números racionales
T: Para resolver un cálculo combinado hay que respetar la **jerarquía de las operaciones**:
R: 1° :: lo que está entre paréntesis
R: 2° :: potencias y raíces
R: 3° :: productos y cocientes (en el orden en que aparecen)
R: 4° :: sumas y restas (en el orden en que aparecen)
T: Si aparece una expresión decimal **periódica**, conviene pasarla primero a fracción para poder operar sin errores de redondeo.
E: 1
Q: \(\left(0,25 + \left(\frac{1}{2}\right)^2\right)\cdot\frac{4}{5} - \sqrt{\frac{4}{9}} : \frac{2}{3} =\)
P: Resolvemos el paréntesis: \(0,25 + \frac{1}{4} = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}\)
P: Resolvemos la raíz: \(\sqrt{\frac{4}{9}} = \frac{2}{3}\). Nos queda: \(\frac{1}{2}\cdot\frac{4}{5} - \frac{2}{3} : \frac{2}{3}\)
P: Resolvemos los productos y cocientes: \(\frac{1}{2}\cdot\frac{4}{5} = \frac{2}{5}\) y \(\frac{2}{3} : \frac{2}{3} = 1\)
P: Restamos: \(\frac{2}{5} - 1 = -\frac{3}{5}\)
A: \(-\frac{3}{5}\)
E: 2 (con decimal periódico)
Q: \(1,5 : \left(\frac{2}{3}\right)^2 + \sqrt[3]{\frac{27}{64}}\cdot 0,5 - 0,\overset{\frown}{6} =\)
P: Pasamos el decimal periódico a fracción: \(0,\overset{\frown}{6} = \frac{6}{9} = \frac{2}{3}\)
P: Resolvemos la potencia y la raíz: \(\left(\frac{2}{3}\right)^2 = \frac{4}{9}\) y \(\sqrt[3]{\frac{27}{64}} = \frac{3}{4}\). Nos queda: \(1,5 : \frac{4}{9} + \frac{3}{4}\cdot 0,5 - \frac{2}{3}\)
P: Resolvemos los productos y cocientes: \(1,5 : \frac{4}{9} = \frac{3}{2}\cdot\frac{9}{4} = \frac{27}{8}\) y \(\frac{3}{4}\cdot 0,5 = \frac{3}{8}\)
P: Sumamos y restamos: \(\frac{27}{8} + \frac{3}{8} - \frac{2}{3} = \frac{30}{8} - \frac{2}{3} = \frac{15}{4} - \frac{2}{3} = \frac{37}{12}\)
A: \(\frac{37}{12}\)
X: Resuelvan los siguientes cálculos combinados.
I: \(\left(0,2 + \left(\frac{1}{3}\right)^2\right)\cdot\frac{3}{5} - \sqrt{\frac{9}{16}} : \frac{3}{10} =\) || \(-\frac{347}{150}\)
I: \(1,5 : \left(\frac{2}{3}\right)^2 + \sqrt[3]{\frac{8}{27}}\cdot 0,5 - \frac{5}{9} =\) || \(\frac{227}{72}\)
I: \(\left(-\frac{3}{2}\right)^2 - 0,8 : 0,4 + \sqrt{\frac{1}{4}}\cdot\left(-\frac{1}{3}\right)^{-1} =\) || \(-\frac{5}{4}\)
I: \(1,25 : \left(\frac{3}{4}\right)^2 + \sqrt[3]{\frac{1}{8}}\cdot 0,6 - 0,\overset{\frown}{4} =\) || \(\frac{187}{90}\)
I: \(\left(-\frac{2}{3}\right)^2 - 0,9 : 0,3 + \sqrt{\frac{4}{25}}\cdot\left(-\frac{1}{4}\right)^{-1} =\) || \(-\frac{187}{45}\)
## Propiedades de la potenciación
R: Producto de potencias de igual base :: \(a^m\cdot a^n = a^{m+n}\)
R: Cociente de potencias de igual base :: \(a^m : a^n = a^{m-n}\)
R: Potencia de potencia :: \(\left(a^m\right)^n = a^{m\cdot n}\)
R: Exponente negativo :: \(\left(\frac{p}{q}\right)^{-n} = \left(\frac{q}{p}\right)^{n}\)
R: Exponente cero :: \(a^0 = 1\) (con \(a \ne 0\))
E: 1
Q: \(\left(\frac{3}{4}\right)^4\cdot\left(\frac{3}{4}\right)^{-1} : \left(\frac{3}{4}\right)^2 =\)
P: Como todas las potencias tienen la misma base, sumamos y restamos los exponentes: \(4 - 1 - 2 = 1\)
A: \(\left(\frac{3}{4}\right)^1 = \frac{3}{4}\)
E: 2
Q: \(\left[\left(\frac{3}{4}\right)^2\right]^3\cdot\left(\frac{3}{4}\right)^{-4} : \left(\frac{4}{3}\right)^{-2} =\)
P: Resolvemos la potencia de potencia: \(\left[\left(\frac{3}{4}\right)^2\right]^3 = \left(\frac{3}{4}\right)^6\)
P: Escribimos \(\left(\frac{4}{3}\right)^{-2}\) con base \(\frac{3}{4}\): \(\left(\frac{4}{3}\right)^{-2} = \left(\frac{3}{4}\right)^2\). Nos queda: \(\left(\frac{3}{4}\right)^6\cdot\left(\frac{3}{4}\right)^{-4} : \left(\frac{3}{4}\right)^2\)
P: Sumamos y restamos los exponentes: \(6 - 4 - 2 = 0\)
A: \(\left(\frac{3}{4}\right)^0 = 1\)
X: Resuelvan aplicando las propiedades de la potenciación.
I: \(\left(\frac{2}{5}\right)^5\cdot\left(\frac{2}{5}\right)^{-2} : \left(\frac{2}{5}\right)^2 =\) || \(\frac{2}{5}\)
I: \(\left[\left(\frac{2}{5}\right)^2\right]^3\cdot\left(\frac{2}{5}\right)^{-4} : \left(\frac{5}{2}\right)^{-3} =\) || \(\frac{5}{2}\)
I: \(\left(\frac{5}{3}\right)^{-2}\cdot\left(\frac{5}{3}\right)^5 : \left(\frac{5}{3}\right)^1 =\) || \(\frac{25}{9}\)
I: \(\left[\left(\frac{5}{3}\right)^{-1}\right]^2\cdot\left(\frac{5}{3}\right)^3 : \left(\frac{3}{5}\right)^{-2} =\) || \(\frac{3}{5}\)
## Propiedades de la radicación
R: Raíz de un producto :: \(\sqrt[n]{a\cdot b} = \sqrt[n]{a}\cdot\sqrt[n]{b}\)
R: Raíz de un cociente :: \(\sqrt[n]{\frac{a}{b}} = \sqrt[n]{a} : \sqrt[n]{b}\)
T: A veces cada fracción por separado **no** tiene raíz exacta, pero el **producto** de los radicandos sí da una raíz exacta. En esos casos conviene multiplicar primero los radicandos y recién después sacar la raíz.
E: 1 (multiplicar antes de sacar la raíz)
Q: \(\sqrt[3]{\frac{4}{25}}\cdot\sqrt[3]{\frac{2}{5}} + \sqrt[3]{\frac{1}{125}} =\)
P: Ni \(\frac{4}{25}\) ni \(\frac{2}{5}\) tienen raíz cúbica exacta por separado, pero su producto sí: \(\frac{4}{25}\cdot\frac{2}{5} = \frac{8}{125}\) y \(\sqrt[3]{\frac{8}{125}} = \frac{2}{5}\)
P: Resolvemos la otra raíz: \(\sqrt[3]{\frac{1}{125}} = \frac{1}{5}\)
A: \(\frac{2}{5} + \frac{1}{5} = \frac{3}{5}\)
E: 2
Q: \(\sqrt{\frac{16}{49}}\cdot\left(\frac{2}{7}\right)^3 : \sqrt[3]{\left(\frac{343}{8}\right)^{-1}} =\)
P: Resolvemos la raíz cuadrada: \(\sqrt{\frac{16}{49}} = \frac{4}{7}\)
P: Resolvemos la raíz cúbica: \(\sqrt[3]{\left(\frac{343}{8}\right)^{-1}} = \sqrt[3]{\frac{8}{343}} = \frac{2}{7}\). Nos queda: \(\frac{4}{7}\cdot\left(\frac{2}{7}\right)^3 : \frac{2}{7}\)
P: Multiplicamos y dividimos: \(\frac{4}{7}\cdot\frac{8}{343} = \frac{32}{2401}\) y \(\frac{32}{2401} : \frac{2}{7} = \frac{32}{2401}\cdot\frac{7}{2} = \frac{16}{343}\)
A: \(\frac{16}{343}\)
X: Resuelvan aplicando las propiedades de la radicación.
I: \(\sqrt[3]{\frac{2}{9}}\cdot\sqrt[3]{\frac{4}{3}} + \sqrt[3]{\frac{1}{27}} =\) || \(1\)
I: \(\sqrt{\frac{4}{49}}\cdot\left(\frac{2}{7}\right)^2 : \sqrt[3]{\left(\frac{343}{8}\right)^{-1}} =\) || \(\frac{4}{49}\)
I: \(\sqrt[3]{\frac{9}{16}}\cdot\sqrt[3]{\frac{3}{4}} + \sqrt[3]{\frac{1}{64}} =\) || \(1\)
I: \(\sqrt{\frac{9}{100}}\cdot\left(\frac{3}{10}\right)^2 : \sqrt[3]{\left(\frac{1000}{27}\right)^{-1}} =\) || \(\frac{9}{100}\)

# ecr | Unidad 3 | Ecuaciones con racionales
> Para repasar y practicar cómo resolver ecuaciones cuando aparecen **fracciones, expresiones decimales, raíces y potencias**. Cada tema tiene una explicación paso a paso, ejemplos resueltos y ejercicios con sus soluciones.
## Ecuaciones con fracciones y expresiones decimales
T: Se resuelven igual que cualquier ecuación: agrupando los términos con \(x\) de un lado y los números del otro, y dividiendo al final. Si aparece una expresión decimal **periódica**, conviene pasarla primero a fracción para poder operar sin errores de redondeo.
E: 1 (con fracciones)
Q: \(\frac{2}{3}x + \frac{1}{6} = \frac{1}{2}x - \frac{1}{3}\)
P: Agrupamos los términos con \(x\) de un lado y los números del otro: \(\frac{2}{3}x - \frac{1}{2}x = -\frac{1}{3} - \frac{1}{6}\)
P: Resolvemos cada lado: \(\frac{2}{3} - \frac{1}{2} = \frac{4}{6} - \frac{3}{6} = \frac{1}{6}\) y \(-\frac{1}{3} - \frac{1}{6} = -\frac{2}{6} - \frac{1}{6} = -\frac{3}{6} = -\frac{1}{2}\). Nos queda: \(\frac{1}{6}x = -\frac{1}{2}\)
P: Despejamos \(x\): \(x = -\frac{1}{2} : \frac{1}{6} = -\frac{1}{2}\cdot 6 = -3\)
A: \(x = -3\)
E: 2 (con decimal periódico)
Q: \(0,8x - 0,25 = (-0,3)^2 + 0,\overset{\frown}{2}\)
P: Pasamos el decimal periódico a fracción: \(0,\overset{\frown}{2} = \frac{2}{9}\)
P: Resolvemos la potencia: \((-0,3)^2 = 0,09\). Nos queda: \(0,8x - 0,25 = 0,09 + \frac{2}{9}\)
P: Despejamos: \(0,8x = 0,09 + \frac{2}{9} + 0,25 = 0,34 + \frac{2}{9}\)
A: \(x = \left(0,34 + \frac{2}{9}\right) : 0,8 = \frac{253}{360}\)
X: Hallen el valor de \(x\) en cada caso.
I: \(\frac{3}{4}x - \frac{1}{3} = \frac{1}{2}x + \frac{5}{6}\) || \(x = \frac{14}{3}\)
I: \(1,2 + 0,5x = -0,3x - 0,6\) || \(x = -\frac{9}{4}\)
I: \(0,6x - 0,4 = (-0,2)^2 + 0,\overset{\frown}{1}\) || \(x = \frac{124}{135}\)
I: \(\frac{1}{3}x + \frac{1}{4} = \frac{1}{6}x - \frac{1}{2}\) || \(x = -\frac{9}{2}\)
I: \(0,9 + 0,4x = -0,6x - 0,3\) || \(x = -\frac{6}{5}\)
I: \(0,5x - 0,3 = (-0,2)^2 + 0,\overset{\frown}{5}\) || \(x = \frac{403}{225}\)
I: \(\frac{5}{6}x - \frac{1}{3} = \frac{1}{2}x + \frac{1}{4}\) || \(x = \frac{7}{4}\)
I: \(1,1 + 0,3x = -0,2x - 0,4\) || \(x = -3\)
I: \(0,4x - 0,6 = (-0,1)^2 + 0,\overset{\frown}{7}\) || \(x = \frac{1249}{360}\)
## Ecuaciones con raíz cuadrada
T: Primero se **despeja la raíz**, dejándola sola de un lado. Después se elevan al cuadrado los dos miembros (eso “cancela” la raíz) y se termina de despejar la \(x\).
E:
Q: \(\sqrt{\frac{2}{3}x + 1} = \frac{1}{3}\)
P: La raíz ya está sola de un lado. Elevamos al cuadrado los dos miembros: \(\frac{2}{3}x + 1 = \left(\frac{1}{3}\right)^2 = \frac{1}{9}\)
P: Despejamos: \(\frac{2}{3}x = \frac{1}{9} - 1 = -\frac{8}{9}\)
A: \(x = -\frac{8}{9} : \frac{2}{3} = -\frac{8}{9}\cdot\frac{3}{2} = -\frac{4}{3}\)
X: Hallen el valor de \(x\) en cada caso.
I: \(\sqrt{\frac{1}{2}x - 3} = \frac{1}{4}\) || \(x = \frac{49}{8}\)
I: \(\sqrt{\frac{3}{4}x + 2} = \frac{1}{2}\) || \(x = -\frac{7}{3}\)
I: \(\sqrt{\frac{1}{3}x + 4} = \frac{2}{3}\) || \(x = -\frac{32}{3}\)
I: \(\sqrt{\frac{2}{5}x - 1} = \frac{3}{5}\) || \(x = \frac{17}{5}\)
I: \(\sqrt{\frac{1}{6}x + 2} = \frac{1}{2}\) || \(x = -\frac{21}{2}\)
I: \(\sqrt{\frac{3}{8}x - 2} = \frac{1}{4}\) || \(x = \frac{11}{2}\)
## Ecuaciones con raíz cúbica
T: Se resuelve primero la raíz cúbica (que **siempre tiene el mismo signo que el radicando**, a diferencia de la raíz cuadrada) y después se despeja la \(x\) normalmente.
E:
Q: \(\frac{1}{2}x + \sqrt[3]{-\frac{1}{8}} = -\frac{5}{6}\)
P: Resolvemos la raíz cúbica: \(\sqrt[3]{-\frac{1}{8}} = -\frac{1}{2}\). Nos queda: \(\frac{1}{2}x - \frac{1}{2} = -\frac{5}{6}\)
P: Despejamos: \(\frac{1}{2}x = -\frac{5}{6} + \frac{1}{2} = -\frac{5}{6} + \frac{3}{6} = -\frac{2}{6} = -\frac{1}{3}\)
A: \(x = -\frac{1}{3} : \frac{1}{2} = -\frac{2}{3}\)
X: Hallen el valor de \(x\) en cada caso.
I: \(\frac{1}{4}x + \sqrt[3]{-\frac{1}{64}} = -\frac{1}{2}\) || \(x = -1\)
I: \(\frac{2}{5}x + \sqrt[3]{-\frac{1}{125}} = -\frac{3}{10}\) || \(x = -\frac{1}{4}\)
I: \(\frac{2}{3}x + \sqrt[3]{-\frac{1}{8}} = -\frac{1}{6}\) || \(x = \frac{1}{2}\)
I: \(\frac{3}{8}x + \sqrt[3]{-\frac{1}{8}} = -\frac{1}{4}\) || \(x = \frac{2}{3}\)
I: \(\frac{1}{2}x + \sqrt[3]{-\frac{27}{64}} = -\frac{5}{8}\) || \(x = \frac{1}{4}\)
I: \(\frac{3}{4}x + \sqrt[3]{-\frac{8}{27}} = -\frac{1}{2}\) || \(x = \frac{2}{9}\)
## Ecuaciones cuadráticas simples (con x²)
T: Cuando la \(x\) aparece elevada al cuadrado, se despeja \(x^2\) normalmente y, al final, se saca raíz cuadrada a los dos lados. Hay que recordar que una raíz cuadrada admite **dos soluciones** (una positiva y una negativa), porque tanto un número como su opuesto, elevados al cuadrado, dan el mismo resultado.
E:
Q: \(9x^2 - \left(-\frac{1}{9}\right) = \frac{2}{9}\)
P: Despejamos \(9x^2\): \(9x^2 = \frac{2}{9} - \frac{1}{9} = \frac{1}{9}\)
P: Despejamos \(x^2\): \(x^2 = \frac{1}{9} : 9 = \frac{1}{81}\)
P: Sacamos raíz cuadrada a los dos lados (dos soluciones posibles): \(x = \sqrt{\frac{1}{81}}\) o \(x = -\sqrt{\frac{1}{81}}\)
A: \(x_1 = \frac{1}{9}\), \(x_2 = -\frac{1}{9}\)
X: Hallen las dos soluciones de \(x\) en cada caso.
I: \(25x^2 - \left(-\frac{1}{25}\right) = \frac{2}{25}\) || \(x_1 = \frac{1}{25}\), \(x_2 = -\frac{1}{25}\)
I: \(36x^2 - \left(-\frac{1}{36}\right) = \frac{5}{36}\) || \(x_1 = \frac{1}{18}\), \(x_2 = -\frac{1}{18}\)
I: \(4x^2 - \left(-\frac{1}{4}\right) = \frac{1}{2}\) || \(x_1 = \frac{1}{4}\), \(x_2 = -\frac{1}{4}\)
I: \(16x^2 - \left(-\frac{1}{16}\right) = \frac{1}{8}\) || \(x_1 = \frac{1}{16}\), \(x_2 = -\frac{1}{16}\)
I: \(49x^2 - \left(-\frac{1}{49}\right) = \frac{2}{49}\) || \(x_1 = \frac{1}{49}\), \(x_2 = -\frac{1}{49}\)
I: \(64x^2 - \left(-\frac{1}{64}\right) = \frac{1}{32}\) || \(x_1 = \frac{1}{64}\), \(x_2 = -\frac{1}{64}\)

# pit | Unidad 6 | Teorema de Pitágoras
> Para repasar y practicar el **teorema de Pitágoras**: cómo calcular la hipotenusa de un triángulo rectángulo, cómo calcular un cateto y cómo aplicar el teorema a problemas de la vida cotidiana.
## Cálculo de la hipotenusa
T: En todo triángulo rectángulo hay un **ángulo recto** (de 90°, marcado con el cuadradito). Los dos lados que forman ese ángulo se llaman **catetos**, y el lado opuesto al ángulo recto (que es siempre el lado más largo) se llama **hipotenusa**.
T: El teorema de Pitágoras dice que, en todo triángulo rectángulo:
R: Fórmula :: \(\text{hipotenusa}^2 = \text{cateto}_1^2 + \text{cateto}_2^2\)
R: Para despejar la hipotenusa :: \(\text{hipotenusa} = \sqrt{\text{cateto}_1^2 + \text{cateto}_2^2}\)
T: Es decir: elevamos al cuadrado los dos catetos, sumamos esos cuadrados, y a ese resultado le sacamos raíz cuadrada.
E:
Q: Un triángulo rectángulo tiene catetos de 5 cm y 12 cm. ¿Cuánto mide la hipotenusa? {tri:5,12,x}
P: Elevamos los catetos al cuadrado: \(5^2 = 25\) y \(12^2 = 144\)
P: Sumamos: \(25 + 144 = 169\)
P: Sacamos raíz cuadrada: \(\sqrt{169} = 13\)
A: la hipotenusa mide 13 cm.
X: Calculen la hipotenusa de cada triángulo rectángulo.
I: {tri:6,8,x} || \(x = \sqrt{6^2 + 8^2} = \sqrt{100} = 10\)
I: {tri:9,12,x} || \(x = \sqrt{9^2 + 12^2} = \sqrt{225} = 15\)
I: {tri:12,16,x} || \(x = \sqrt{12^2 + 16^2} = \sqrt{400} = 20\)
I: {tri:15,20,x} || \(x = \sqrt{15^2 + 20^2} = \sqrt{625} = 25\)
## Cálculo de un cateto
T: Si en cambio conocemos la hipotenusa y un cateto, y queremos hallar el otro cateto, despejamos la fórmula de otra manera:
R: Fórmula :: \(\text{cateto}^2 = \text{hipotenusa}^2 - (\text{el otro cateto})^2\)
R: Para despejar el cateto :: \(\text{cateto} = \sqrt{\text{hipotenusa}^2 - \text{cateto}^2}\)
T: Es decir: elevamos al cuadrado la hipotenusa y el cateto conocido, **restamos** esos cuadrados (hipotenusa² menos cateto², en ese orden), y al resultado le sacamos raíz cuadrada.
E:
Q: Un triángulo rectángulo tiene un cateto de 9 cm y una hipotenusa de 41 cm. ¿Cuánto mide el otro cateto? {tri:9,x,41}
P: Elevamos al cuadrado: \(41^2 = 1681\) y \(9^2 = 81\)
P: Restamos (hipotenusa² menos cateto²): \(1681 - 81 = 1600\)
P: Sacamos raíz cuadrada: \(\sqrt{1600} = 40\)
A: el otro cateto mide 40 cm.
X: Calculen el cateto que falta en cada triángulo rectángulo.
I: {tri:6,x,10} || \(x = \sqrt{10^2 - 6^2} = \sqrt{64} = 8\)
I: {tri:9,x,15} || \(x = \sqrt{15^2 - 9^2} = \sqrt{144} = 12\)
I: {tri:5,x,13} || \(x = \sqrt{13^2 - 5^2} = \sqrt{144} = 12\)
I: {tri:7,x,25} || \(x = \sqrt{25^2 - 7^2} = \sqrt{576} = 24\)
## Problemas de aplicación
T: Muchas situaciones cotidianas se pueden resolver con el teorema de Pitágoras, aunque no aparezca dibujado un triángulo. Para resolverlas:
R: 1° :: Identificá los dos datos que forman el ángulo recto (por ejemplo, una altura y una distancia horizontal) y la medida que te piden calcular.
R: 2° :: Hacé un dibujo del triángulo rectángulo que representa la situación.
R: 3° :: Aplicá el teorema de Pitágoras: si te piden el lado más largo (el que conecta los dos puntos extremos), es la hipotenusa; si te piden uno de los otros dos lados, es un cateto.
E:
Q: Una antena de 15 m de altura está sostenida por un cable que llega al suelo a 8 m de la base. ¿Cuánto mide el cable? {tri:15 m,8 m,x}
P: La altura (15 m) y la distancia a la base (8 m) son los catetos; el cable es la hipotenusa.
P: Elevamos al cuadrado y sumamos: \(8^2 + 15^2 = 64 + 225 = 289\)
P: Sacamos raíz cuadrada: \(\sqrt{289} = 17\)
A: el cable mide 17 m.
X: Resuelvan aplicando el teorema de Pitágoras.
I: Una escalera se apoya en una pared. La base está a 10 m de la pared y alcanza una altura de 24 m. ¿Cuánto mide la escalera? {tri:24 m,10 m,x} || \(x = \sqrt{10^2 + 24^2} = \sqrt{676} = 26\). La escalera mide 26 m.
I: La pantalla de una tablet mide 18 cm de ancho y 24 cm de alto. ¿Cuánto mide su diagonal? {tri:24 cm,18 cm,x} || \(x = \sqrt{18^2 + 24^2} = \sqrt{900} = 30\). La diagonal mide 30 cm.
I: Una persona camina 20 km hacia el este y luego 21 km hacia el norte. ¿A qué distancia en línea recta quedó del punto de partida? {tri:21 km,20 km,x} || \(x = \sqrt{20^2 + 21^2} = \sqrt{841} = 29\). Quedó a 29 km del punto de partida.
# int2 | Todos los temas | Evaluación integradora
> Un **repaso rápido** de los 6 temas de la Evaluación integradora: números naturales, números enteros, ecuaciones con números enteros, números racionales, ecuaciones con números racionales y teorema de Pitágoras. Cada tema tiene lo esencial y un ejemplo resuelto paso a paso. Para la teoría completa y más práctica de cada tema, mirá el apunte de ese tema. Al final hay **un ejercicio de cada tema**, como en la evaluación, con sus respuestas.
## Números naturales: cálculo combinado
R: 1.° :: paréntesis
R: 2.° :: potencias y raíces
R: 3.° :: productos y cocientes (en el orden en que aparecen)
R: 4.° :: sumas y restas (en el orden en que aparecen)
T: Todos los resultados, incluso los parciales, son números naturales.
E: cálculo combinado
Q: \(5^2 : 5 + (12 - 3)\cdot 2 - \sqrt{36} + \sqrt[3]{1}\)
P: Potencias, raíces y el paréntesis: \(5^2 = 25\), \(12 - 3 = 9\), \(\sqrt{36} = 6\), \(\sqrt[3]{1} = 1\).
P: Productos y cocientes: \(25 : 5 = 5\) y \(9\cdot 2 = 18\).
P: Sumas y restas en orden: \(5 + 18 - 6 + 1 = 18\).
A: \(18\)
X: Resolvé cada cálculo.
I: \(3^2 : 3 + (14 - 6)\cdot 4 - \sqrt{49} + \sqrt[3]{64}\) || \(9 : 3 + 8\cdot 4 - 7 + 4 = 3 + 32 - 7 + 4 = 32\)
I: \(9^2 : 9 + (21 - 12)\cdot 2 - \sqrt{4} + \sqrt[3]{27}\) || \(81 : 9 + 9\cdot 2 - 2 + 3 = 9 + 18 - 2 + 3 = 28\)
I: \(5^2 : 5 + (40 - 28)\cdot 3 - \sqrt{121} + \sqrt[3]{1000}\) || \(25 : 5 + 12\cdot 3 - 11 + 10 = 5 + 36 - 11 + 10 = 40\)
## Números enteros: cálculo combinado
R: Exponente par :: el resultado es **positivo**: \((-2)^2 = 4\).
R: Exponente impar :: el resultado es **negativo**: \((-2)^3 = -8\).
R: Raíz cúbica de un negativo :: existe y es **negativa**: \(\sqrt[3]{-8} = -2\).
R: Raíz cuadrada de un negativo :: **no tiene solución** en los números reales.
T: ¡Ojo con el signo de adelante! Si un término está precedido por un signo menos, le cambia el signo: \(-(-6) = +6\).
E: cálculo combinado
Q: \(\sqrt[3]{-1}\cdot \sqrt[3]{-8} + \left[(-2)^2\right]^3 : \left[(-2)^2\right]^2 - 3\cdot (-2)\)
P: Raíces cúbicas: \(\sqrt[3]{-1} = -1\) y \(\sqrt[3]{-8} = -2\), entonces \((-1)\cdot (-2) = 2\).
P: Potencias: \(\left[(-2)^2\right]^3 = 4^3 = 64\) y \(\left[(-2)^2\right]^2 = 4^2 = 16\), entonces \(64 : 16 = 4\).
P: Último término: \(3\cdot (-2) = -6\), y como está precedido por un signo menos: \(-(-6) = +6\).
P: Resultado: \(2 + 4 + 6 = 12\).
A: \(12\)
X: Resolvé cada cálculo.
I: \(\sqrt[3]{-27}\cdot \sqrt[3]{-1} + \left[(-4)^2\right]^3 : \left[(-4)^2\right]^2 - 2\cdot (-7)\) || \((-3)\cdot (-1) = 3\); \(4096 : 256 = 16\); \(-2\cdot (-7) = +14\). Total: \(3 + 16 + 14 = 33\)
I: \(\sqrt[3]{-125}\cdot \sqrt[3]{-8} + \left[(-3)^2\right]^3 : \left[(-3)^2\right]^2 - 5\cdot (-2)\) || \((-5)\cdot (-2) = 10\); \(729 : 81 = 9\); \(-5\cdot (-2) = +10\). Total: \(10 + 9 + 10 = 29\)
I: \(\sqrt[3]{-1}\cdot \sqrt[3]{-64} + \left[(-5)^2\right]^3 : \left[(-5)^2\right]^2 - 3\cdot (-4)\) || \((-1)\cdot (-4) = 4\); \(15625 : 625 = 25\); \(-3\cdot (-4) = +12\). Total: \(4 + 25 + 12 = 41\)
## Ecuaciones con números enteros
R: Potencia 0 :: cualquier número distinto de 0 elevado a la 0 da **1**: \((-2)^0 = 1\).
R: Cuadrado igualado a un positivo :: hay **dos soluciones**: una con la raíz positiva y otra con la raíz negativa.
T: Primero se resuelve el lado que no tiene x. Después se despeja el cuadrado completo (no hace falta desarrollarlo) y se saca la raíz cuadrada.
E: ecuación con un cuadrado
Q: \((x + 2)^2 - 4 = 3^2\cdot (-2)^0 + \sqrt{9}\)
P: Resolvemos el lado derecho: \(3^2\cdot (-2)^0 + \sqrt{9} = 9\cdot 1 + 3 = 12\). Nos queda: \((x + 2)^2 - 4 = 12\).
P: Despejamos el cuadrado: \((x + 2)^2 = 12 + 4 = 16\).
P: Sacamos raíz cuadrada (dos soluciones): \(x + 2 = 4\) o \(x + 2 = -4\).
A: \(x = 2\) ó \(x = -6\)
X: Resolvé cada ecuación.
I: \((x + 1)^2 - 8 = 4^2\cdot (-3)^0 + \sqrt{1}\) || Lado derecho: \(16 + 1 = 17\). \((x + 1)^2 = 25\), \(x + 1 = 5\) o \(x + 1 = -5\). \(x = 4\) ó \(x = -6\)
I: \((x + 8)^2 - 26 = 2^2\cdot (-9)^0 + \sqrt{36}\) || Lado derecho: \(4 + 6 = 10\). \((x + 8)^2 = 36\), \(x + 8 = 6\) o \(x + 8 = -6\). \(x = -2\) ó \(x = -14\)
I: \((x + 3)^2 - 28 = 7^2\cdot (-5)^0 + \sqrt{16}\) || Lado derecho: \(49 + 4 = 53\). \((x + 3)^2 = 81\), \(x + 3 = 9\) o \(x + 3 = -9\). \(x = 6\) ó \(x = -12\)
## Números racionales: cálculo combinado
T: Es la misma jerarquía de operaciones que con los naturales y los enteros, pero ahora con fracciones y decimales. Conviene **pasar los decimales a fracción** antes de empezar.
R: Potencia de una fracción :: se elevan el numerador y el denominador: \(\left(\frac{1}{2}\right)^2 = \frac{1}{4}\).
R: Raíz de una fracción :: se saca la raíz del numerador y del denominador: \(\sqrt{\frac{1}{9}} = \frac{1}{3}\).
R: Potencias de igual base :: en el producto se **suman** los exponentes y en el cociente se **restan**.
R: Dividir fracciones :: se multiplica por la fracción dada vuelta: \(\frac{1}{3} : \frac{1}{2} = \frac{1}{3}\cdot 2 = \frac{2}{3}\).
E: cálculo combinado
Q: \(\left(0{,}1 + \left(\frac{1}{2}\right)^2\right)\cdot \frac{2}{3} - \sqrt{\frac{1}{9}} : \frac{1}{2} + \left(\frac{1}{2}\right)^{2}\cdot \left(\frac{1}{2}\right)^{-1} : \left(\frac{1}{2}\right)^{1}\)
P: Pasamos \(0{,}1\) a fracción y resolvemos el paréntesis: \(\frac{1}{10} + \frac{1}{4} = \frac{2}{20} + \frac{5}{20} = \frac{7}{20}\).
P: Resolvemos la raíz: \(\sqrt{\frac{1}{9}} = \frac{1}{3}\).
P: En el último término todas las potencias tienen la misma base: \(2 - 1 - 1 = 0\), entonces \(\left(\frac{1}{2}\right)^0 = 1\).
P: Multiplicamos y dividimos: \(\frac{7}{20}\cdot \frac{2}{3} = \frac{7}{30}\) y \(\frac{1}{3} : \frac{1}{2} = \frac{2}{3}\).
P: Sumamos y restamos: \(\frac{7}{30} - \frac{2}{3} + 1 = \frac{7}{30} - \frac{20}{30} + \frac{30}{30} = \frac{17}{30}\).
A: \(\frac{17}{30}\)
X: Resolvé cada cálculo.
I: \(\left(0{,}3 + \left(\frac{1}{5}\right)^2\right)\cdot \frac{5}{2} - \sqrt{\frac{1}{4}} : \frac{3}{4} + \left(\frac{2}{3}\right)^{2}\cdot \left(\frac{2}{3}\right)^{-1} : \left(\frac{2}{3}\right)^{1}\) || Paréntesis: \(\frac{17}{50}\); raíz: \(\frac{1}{2}\); último término: exponente \(2 + (-1) - 1 = 0\), da \(1\). \(\frac{17}{20} - \frac{2}{3} + 1 = \frac{71}{60}\)
I: \(\left(0{,}5 + \left(\frac{1}{4}\right)^2\right)\cdot \frac{8}{9} - \sqrt{\frac{25}{36}} : \frac{5}{3} + \left(\frac{4}{5}\right)^{3}\cdot \left(\frac{4}{5}\right)^{-1} : \left(\frac{4}{5}\right)^{1}\) || Paréntesis: \(\frac{9}{16}\); raíz: \(\frac{5}{6}\); último término: exponente \(3 + (-1) - 1 = 1\), da \(\frac{4}{5}\). \(\frac{1}{2} - \frac{1}{2} + \frac{4}{5} = \frac{4}{5}\)
I: \(\left(0{,}2 + \left(\frac{1}{3}\right)^2\right)\cdot \frac{9}{4} - \sqrt{\frac{16}{9}} : \frac{2}{3} + \left(\frac{3}{2}\right)^{2}\cdot \left(\frac{3}{2}\right)^{-1} : \left(\frac{3}{2}\right)^{1}\) || Paréntesis: \(\frac{14}{45}\); raíz: \(\frac{4}{3}\); último término: exponente \(2 + (-1) - 1 = 0\), da \(1\). \(\frac{7}{10} - 2 + 1 = -\frac{3}{10}\)
## Ecuaciones con números racionales
T: Primero se resuelve todo el lado de la ecuación que **no tiene x** (potencias, raíces y decimales), y recién después se despeja la x, pasando de miembro los términos con su operación inversa.
R: Lo que resta :: pasa sumando.
R: Lo que multiplica a la x :: pasa dividiendo (o se multiplica por la fracción dada vuelta).
E: ecuación con fracciones y decimales
Q: \(\frac{1}{2}x - 0{,}5 = (-0{,}2)^2 + \sqrt{\frac{1}{16}}\)
P: Resolvemos el lado derecho: \((-0{,}2)^2 + \sqrt{\frac{1}{16}} = 0{,}04 + 0{,}25 = 0{,}29\). Nos queda: \(\frac{1}{2}x - 0{,}5 = 0{,}29\).
P: Pasamos \(-0{,}5\) sumando: \(\frac{1}{2}x = 0{,}29 + 0{,}5 = 0{,}79\).
P: Pasamos \(\frac{1}{2}\) dividiendo (o multiplicamos por 2): \(x = 0{,}79\cdot 2 = 1{,}58\).
A: \(x = 1{,}58 = \frac{79}{50}\)
X: Resolvé cada ecuación.
I: \(\frac{1}{4}x - 0{,}2 = (-0{,}1)^2 + \sqrt{\frac{1}{4}}\) || Lado derecho: \(0{,}01 + \frac{1}{2} = \frac{51}{100}\). \(\frac{1}{4}x = \frac{51}{100} + \frac{1}{5} = \frac{71}{100}\). \(x = \frac{71}{100}\cdot 4 = \frac{71}{25}\)
I: \(\frac{2}{3}x - 0{,}3 = (-0{,}2)^2 + \sqrt{\frac{1}{25}}\) || Lado derecho: \(0{,}04 + \frac{1}{5} = \frac{6}{25}\). \(\frac{2}{3}x = \frac{6}{25} + \frac{3}{10} = \frac{27}{50}\). \(x = \frac{27}{50}\cdot \frac{3}{2} = \frac{81}{100}\)
I: \(\frac{3}{5}x - 0{,}1 = (-0{,}3)^2 + \sqrt{\frac{1}{16}}\) || Lado derecho: \(0{,}09 + \frac{1}{4} = \frac{17}{50}\). \(\frac{3}{5}x = \frac{17}{50} + \frac{1}{10} = \frac{11}{25}\). \(x = \frac{11}{25}\cdot \frac{5}{3} = \frac{11}{15}\)
## Teorema de Pitágoras
T: En todo triángulo rectángulo, la **hipotenusa** (el lado opuesto al ángulo recto) al cuadrado es igual a la suma de los **catetos** al cuadrado.
R: Hipotenusa :: \(c^2 = a^2 + b^2\), entonces \(c = \sqrt{a^2 + b^2}\)
R: Cateto :: \(a^2 = c^2 - b^2\), entonces \(a = \sqrt{c^2 - b^2}\)
E: problema
Q: Una escalera apoyada contra una pared llega hasta 24 m de altura, con la base a 7 m de la pared. ¿Cuánto mide la escalera? {tri:24 m,7 m,x}
P: Aplicamos el teorema: \(x^2 = 7^2 + 24^2 = 49 + 576 = 625\).
P: Sacamos raíz cuadrada: \(x = \sqrt{625} = 25\).
A: la escalera mide 25 m.
X: Resolvé cada problema. Hacé un dibujo y marcá cuál es la hipotenusa.
I: Un terreno rectangular mide 12 m de ancho y 35 m de largo. ¿Cuánto mide su diagonal? {tri:12 m,35 m,x} || \(x = \sqrt{12^2 + 35^2} = \sqrt{1369} = 37\) m
I: Una rampa sube 15 cm de altura y avanza 36 cm en el piso. ¿Cuánto mide la rampa? {tri:15 cm,36 cm,x} || \(x = \sqrt{15^2 + 36^2} = \sqrt{1521} = 39\) cm
I: Un cable va desde la punta de un mástil de 40 m hasta un punto del suelo a 9 m de la base. ¿Cuánto mide el cable? {tri:40 m,9 m,x} || \(x = \sqrt{40^2 + 9^2} = \sqrt{1681} = 41\) m
## Practicá como en la evaluación
T: Un ejercicio de cada tema, con la misma estructura que la Evaluación integradora. Resolvelos en una hoja mostrando todo el procedimiento y después compará con la solución.
X: Un ejercicio de cada tema.
I: **Números naturales.** \(8^2 : 8 + (15 - 7)\cdot 3 - \sqrt{25} + \sqrt[3]{8}\) || \(64 : 8 + 8\cdot 3 - 5 + 2 = 8 + 24 - 5 + 2 = 29\)
I: **Números enteros.** \(\sqrt[3]{-64}\cdot \sqrt[3]{-1} + \left[(-3)^2\right]^3 : \left[(-3)^2\right]^2 - 6\cdot (-3)\) || \((-4)\cdot (-1) = 4\); \(729 : 81 = 9\); \(-6\cdot (-3) = +18\). Total: \(4 + 9 + 18 = 31\)
I: **Ecuaciones con números enteros.** \((x + 4)^2 - 18 = 4^2\cdot (-5)^0 + \sqrt{4}\) || Lado derecho: \(16 + 2 = 18\). \((x + 4)^2 = 36\), \(x + 4 = 6\) o \(x + 4 = -6\). \(x = 2\) ó \(x = -10\)
I: **Números racionales.** \(\left(0{,}2 + \left(\frac{1}{3}\right)^2\right)\cdot \frac{3}{4} - \sqrt{\frac{1}{4}} : \frac{1}{3} + \left(\frac{2}{3}\right)^{2}\cdot \left(\frac{2}{3}\right)^{-1} : \left(\frac{2}{3}\right)^{1}\) || Paréntesis: \(\frac{14}{45}\); raíz: \(\frac{1}{2}\); último término: exponente \(2 + (-1) - 1 = 0\), da \(1\). \(\frac{7}{30} - \frac{3}{2} + 1 = -\frac{4}{15}\)
I: **Ecuaciones con números racionales.** \(\frac{3}{4}x - 0{,}4 = (-0{,}1)^2 + \sqrt{\frac{1}{25}}\) || Lado derecho: \(0{,}01 + \frac{1}{5} = \frac{21}{100}\). \(\frac{3}{4}x = \frac{21}{100} + \frac{2}{5} = \frac{61}{100}\). \(x = \frac{61}{100}\cdot \frac{4}{3} = \frac{61}{75}\)
I: **Teorema de Pitágoras.** Hallá la hipotenusa del triángulo rectángulo cuyos catetos miden 13 cm y 84 cm. {tri:13 cm,84 cm,x} || \(x = \sqrt{13^2 + 84^2} = \sqrt{169 + 7056} = \sqrt{7225} = 85\) cm
`;
