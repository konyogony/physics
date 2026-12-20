---
title: Operators
order: 3
---

# Operators and the Schrodinger equation

This page will focus on [Lecture 5](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-5/) which introduces us to operators and the Schrodinger equation.

I like to think of operators as transformations. They are tools which act on objects, to give a different object. They basically scramble the information in a very specific way.
We can also think of operators as matrices, and objects as vectors: $\mathbf{M}\,\vec{v}_1=\vec{v}_2$.

Previousely, we have already disuccessed one such operator -- the momentum operator $\hat{p} = -i\hbar\partial_x$. And we saw that when this operator acts on the wave function $\psi(x)$, we get back $\hbar k \cdot \psi(x)$.
Well, this is a very special case which is reserved for only certain functions. Using the linear algebra approach we can make the correlation that this is a sort-of eigenvector/eignevalue sitution: $\mathbf{M}\vec{v}=\lambda \vec{v}$. In our case, the eigenfunction is $\psi(x)$, since it remains the same only to be scaled up or down by some constant, eigenvalue, of $\hbar k$.
We can generalise this in terms of operators the following way: the operator $\hat{O}$ acted upon an eigenfunction $f_a(x)$ will give us the eigenvalue $a$ with the relation $\hat{O}f_a(x)=a\,f_a(x)$.

Just like with fourier transforms, we can compose any normalisable and continous wave-function $\psi(x)$ using only a linear combination of eigenfunctions $\psi_n(x)$, represented as $\psi(x) = \sum c_n \psi_n(x)$ where $c_n$ is the complex eigenvalue. If we take the modulus squared $\left|c_n\right|^2$ of this constant, we will get the probability density of getting that specific state $\psi_n(x)$.

Additionally, there is a family of operators which are classified as **linear** operators. This means they have the distributive property where $\hat{O}\left(\alpha\,  f(x)+ \beta\,  g(x)\right) = \alpha\, \hat{O}f(x) + \beta\, \hat{O}g(x)$. But also, just like matrices, operators are not commutative, meaning the order matters: $(\hat{x}\hat{p})\,f(x) \neq (\hat{p}\hat{x})\,f(x)$.
We can also take the diffference between these two orders to get the commutator operation, commonly written as $[\hat{k},\hat{j}]f(x) = (\hat{k}\hat{j}-\hat{j}\hat{k})f(x)$. We can then compute $[\hat{x},\hat{p}]\psi(x)$ where $\psi(x) = Ne^{ikx}$:

$$
[\hat{x},\hat{p}]\psi(x) = (\hat{x}\hat{p}-\hat{p}\hat{x})\psi(x)\\
[\hat{x},\hat{p}]\psi(x) = (\hat{x}\hat{p})\psi(x) - (\hat{p}\hat{x})\psi(x)\\
[\hat{x},\hat{p}]\psi(x) = (\hat{x}(\hat{p}\, Ne^{ikx})) - (\hat{p}(\hat{x}\, Ne^{ikx}))\\
[\hat{x},\hat{p}]\psi(x) = (\hat{x}(\hbar k Ne^{ikx}) - (\hat{p}(x Ne^{ikx})\\
[\hat{x},\hat{p}]\psi(x) = \hbar kx Ne^{ikx} - (-i\hbar \frac{\partial}{\partial x} \left[x Ne^{ikx}\right])\\
$$

As you can see, the term on the right gets messy quick, which furhter illustrates the non-commutatitvity.

$$
[\hat{x},\hat{p}]\psi(x) = \hbar kx Ne^{ikx} - (-i\hbar \frac{\partial}{\partial x} \left[x Ne^{ikx}\right])\\
[\hat{x},\hat{p}]\psi(x) = \hbar kx Ne^{ikx}  + i\hbar \left(Ne^{ikx} + xikNe^{ikx} \right)\\
[\hat{x},\hat{p}]\psi(x) = \hbar kx Ne^{ikx}  + i\hbar Ne^{ikx} + xi^2 \hbar kNe^{ikx}\\
[\hat{x},\hat{p}]\psi(x) = i\hbar Ne^{ikx}\\
[\hat{x},\hat{p}]\psi(x) = i\hbar \psi(x)\\
$$

More importantly, we didn't need this exact wavefunction, it could've been any $\psi(x)$. This essentially proves the uncertainty principle, since $i\hbar$ is clearly not zero we are not able to find the momentum and position at the same time -- it even gives us a complex value!

Before we talk about energy, we have to understand the general representation of a wave. We can say that a wave with wavenumber $k$ and angular frequency $\omega$ can be represented as $\exp{\left(i(kx-\omega t)\right)}$ or $\exp{\left(i(\vec{k}\cdot \vec{x} -\omega t)\right)}$ if we are working with vectors. We can now recall that the momentum can be written as $p=\hbar k$, while energy as $E=\hbar \omega$. Well, if momentum is extracted from the exponent using $\partial_x$, we can do the same for energy with $\partial_t$!

$$
\frac{\partial}{\partial t} e^{i(kx-\omega t)} =  -\omega i e^{i(kx - \omega t)}
$$

Which means that we can write the energy operator $\hat{E}$ as $i\hbar \partial_t$, notice the negative sign is gone because of the already existing negative in the exponent.

We can also say that any particle in a system would have the total energy (hamiltonian) of $p^2/2m + V(x)$, with the terms representing the kinetic and potential energy respectively. We can then convert this into the operator notation:

$$
\hat{H} = \frac{\hat{p}^2}{2m} + V(\hat{x})\\
\hat{H} = \frac{-\hbar^2}{2m} \frac{\partial^2}{\partial x^2} + V(x)\\
$$

You might now see where this is leading to, but we can say that we can act on a wavefunction $\psi(x)$ with the hamiltonian operator $\hat{H}$ to get the total energy $E$ of wavefunction: $\hat{H}\psi(x) = E\psi(x)$ (notice how $E$ is also an eigenvalue).
That exact statement is the time-independant Schrodinger equation! But what makes this really cool is the leap we can make to make it time-dependant -- replace $E$ with $\hat{E}$:

$$
\hat{H}\psi(x) = \hat{E}\psi(x)\\
\left(\frac{-\hbar^2}{2m} \frac{\partial^2}{\partial x^2} + V(x)\right)\psi(x) = \left(i\hbar \frac{\partial}{\partial t}\right)\psi(x)\\
\frac{-\hbar^2}{2m} \frac{\partial^2 \psi(x)}{\partial x^2} + V(x)\, \psi(x) = i\hbar\,\frac{\partial \psi(x) }{\partial t}\\
$$

Then, if we want to expand this to more than one dimension, we can replace the $\partial_x^2$ term with the laplacian operator $\nabla^2$!! This then gives us:

$$
\boxed{
\frac{-\hbar^2}{2m} \nabla^2 \psi + V\cdot \psi = i\hbar\,\frac{\partial \psi}{\partial t}\\
}
$$

# Problem Set 3

I took a longer break than expected, got my MIT undergraduate admission result -- rejected. But its okay. OpenCourseWare is available for anyone, even if you are not going to MIT. Hence, I will continue my studies in this course. With that, I will now begin working on [Problem Set 3](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/a56400d0e5a383eaa918356d128d1ff8_MIT8_04S13_ps3.pdf).

## Question 1

### (a)

We are given a list of operators,

$$
\begin{aligned}
\hat{\mathbb{1}}f(x) &= f(x)\\
\hat{S}f(x) &= f^2(x)\\
\hat{D}f(x) &= \partial_x f(x)\\
\hat{I}_xf(x) &= \int_0^x dx^\prime f(x^\prime)\\
\hat{A}f(x) &= f(x)+3\\
\hat{\mathbb{P}}_gf(x) &= g(x)\\
\hat{T}_Lf(x) &=  f(x-L)\\
\end{aligned}
$$

We have to determine which are linear. $\hat{\mathbb{1}}$ is linear because it ouputs the same function as before. $\hat{S}$ is not linear since when a sum of two functions are squared, we will get an 'interference' term.
$\hat{D}$ is linear since derivatives are linear. $\hat{I}_x$ is also linear because we can split the integral into multiple individual integrals. $\hat{A}$ is not linear since we will get a $+3$ term if we apply to the whole function and a $+3(a+b)$ term if we apply it to individual components. Next, $\hat{\mathbb{P}}_g$ is not linear since if we apply it to the combination of two functions we will get a single $g(x)$ out, while applying to separate components gives us $ag(x)+bg(x)$.
Lastly, $\hat{T}_L$ is linear since changing we can change the input for multiple functions.

### (b)(i)

Now, we have to determine the eigenvalues and eigenfunctions for the following operators: $\hat{\mathbb{1}}, \hat{S}, \hat{x}, \hat{D}$.

For $\hat{\mathbb{1}}$, any function that is defined for $x\neq 0$ will have an eigenvalue of $1$. Then, the $\hat{S}$ operator would have an eigenfunction of $f_a(x) = c$, where c is any real constant, meaning the eigenvalue for this would also be $c$. Next, we have $\hat{x}$. A tricky one:

$$
\hat{x}f_a(x)=af_a(x)\\
xf_a(x)=af_a(x)\\
(x-a)f_a(x)=0\\
$$

The only function which will behave this way is the dirac delta function $\delta(x-a)$. When $x=a$, then the function will give us $\infty$, but $(x-a)=0$, and on values $x\neq 0$ the function will also give us $0$. Lastly, the $\hat{D}$ operator has an eigenfunction of $e^{\alpha x}$, and an eigenvalue of $\alpha$. Pretty self explantory.

However, this was all considered for arbitrary functions.

### (b)(ii)

If we now look only at continous functions on the real line, the $\delta$ function will not work anymore. Hence, $\hat{x}$ does not have an eigenfunction.

### (b)(iii)

If we only consider continous functions on the real line which do not diverge at infinity, then we are not able to use $e^{\alpha x}$. Hence, it also will not have an eigenfunction.

### (b)(iv)

Lastly, if only square-normalisable continous functions are considered, then none of the above will work as their integral over $[-\infty,+\infty]$ will not be between $0$ and $\infty$.

### (c)

We have to show that eigenfunctions of $\hat{T}_L$ are of the form $\phi_\beta(x) = e^{\beta x }g(x)$, where $\beta$ is a complex number and $g$ is a periodic function with period $L$, $g(x+L)=g(x)$.

We can start off with:

$$
\hat{T}_Lf_a(x)= af_a(x)\\
f_a(x-L)= af_a(x)\\
\frac{f_a(x-L)}{f_a(x)}= a\\
$$

Now, if we reason logically, the only function that when divded by a translation of itself will give a constant is in the form $e^{\beta x}$, it is periodic in its nature. Hence,

$$
\frac{f_a(x-L)}{f_a(x)}= a\\
\frac{e^{\beta (x-L)}}{e^{\beta x}}= a\\
\frac{e^{\beta x}e^{\beta -L}}{e^{\beta x}}= a\\
e^{\beta -L}= a\\
$$

And now we have also found the eigenvalue.

## Question 2

### (a)

Using the same definitions for operators, show that $[\hat{T}_L, \hat{x}]=-L\hat{T}_L$. We can use the definition of a commutator:

$$
[\hat{T}_L, \hat{x}]f(x) = (\hat{T}_L\hat{x}-\hat{x}\hat{T}_L)f(x)\\
[\hat{T}_L, \hat{x}]f(x) = (\hat{T}_L\hat{x})f(x)-(\hat{x}\hat{T}_L)f(x)\\
[\hat{T}_L, \hat{x}]f(x) = \hat{T}_L\,xf(x)-\hat{x}\,f(x-L)\\
[\hat{T}_L, \hat{x}]f(x) = (x-L)f(x-L)-xf(x-L)\\
[\hat{T}_L, \hat{x}]f(x) = -Lf(x-L)\\
[\hat{T}_L, \hat{x}] = -L\hat{T}_L\\
$$

### (b)

Next, we have to show that $[\hat{T}_L,\hat{D}]=0$.

$$
[\hat{T}_L, \hat{D}]f(x) = (\hat{T}_L\hat{D}-\hat{D}\hat{T}_L)f(x)\\
[\hat{T}_L, \hat{D}]f(x) = (\hat{T}_L\hat{D})f(x)-(\hat{D}\hat{T}_L)f(x)\\
[\hat{T}_L, \hat{D}]f(x) = \hat{T}_Lf^\prime(x)-\hat{D}f(x-L)\\
[\hat{T}_L, \hat{D}]f(x) = f^\prime(x-L)-f^\prime(x-L) = 0\\
$$

### (c)

Now, we have to show that $\hat{T}_L=e^{-L\hat{D}}$. Operator in the exponent\ldots Weird? Yes, but just appply Taylor series:

$$
\hat{T}_Lf(x)=e^{-L\hat{D}}f(x)\\
f(x-L)=(\hat{1}+(-L\hat{D})+\frac{1}{2}(-L\hat{D})^2 + \ldots)f(x)\\
f(x-L)=f(x)-Lf^\prime(x)+\frac{1}{2}L^2f^{\prime\prime}(x) + \ldots\\
$$

Now, as you can see, this is inherently true since the RHS is just the taylor expansion of $f(x-L)$ around $x$.

### (d)

Now, we have to use results from (a) and (c) to show that $[\hat{D},\hat{x}]=\hat{1}$. I was stuck on this one, cause I could prove from the result that this is true, however, it was quite tricky to get to this in the first place.

First, recall that $[\hat{T}_L, \hat{x}]=-L\hat{T}_L$. Next, substitute the newely found definition for $\hat{T}_L$:

$$
[\hat{T}_L, \hat{x}]=-L\hat{T}_L\\
[e^{-L\hat{D}}, \hat{x}]=-Le^{-L\hat{D}}\\
[(\hat{1}-L\hat{D}+\ldots), \hat{x}]=-L(\hat{1}-L\hat{D}+\ldots)\\
$$

Next, we can use the distributive property:

$$
[(\hat{1}-L\hat{D}+\ldots), \hat{x}]=-L(\hat{1}-L\hat{D}+\ldots)\\
[\hat{1},\hat{x}] + [-L\hat{D},\hat{x}] + [\ldots, \hat{x}] = -L\hat{1}-L^2\hat{D}+\ldots\\
[-L\hat{D},\hat{x}] + [\ldots, \hat{x}] = -L\hat{1}-L^2\hat{D}+\ldots\\
$$

Then, dividing by $-L$:

$$
[-L\hat{D},\hat{x}] + [\ldots, \hat{x}] = -L\hat{1}-L^2\hat{D}+\ldots\\
[\hat{D},\hat{x}] + [\ldots, \hat{x}] = \hat{1}+L\hat{D}+\ldots\\
$$

And, taking the limit as $L\to 0$.

$$
[\hat{D},\hat{x}] + [\ldots, \hat{x}] = \hat{1}+L\hat{D}+\ldots\\
[\hat{D},\hat{x}] = \hat{1}\\
$$

Do not exactly like this proof. Feels more like hand-wavey mathematics, but it works.

### (e)

How does $\hat{T}_L$ act on $\tilde{f}(k)$, the fourier transform of $f(x)$? Well, lets look at it:

$$
\mathcal{F}\{\hat{T}_L f(x)\}=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, \hat{T}_Lf(x) e^{-ikx}\\
\hat{T}_L \tilde{f}(k)=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, f(x-L) e^{-ikx}
$$

Then, use the substitution $u=x-L \Longrightarrow du=dx$:

$$
\hat{T}_L \tilde{f}(k)=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, f(x-L) e^{-ikx}\\
\hat{T}_L \tilde{f}(k)=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} du\, f(u) e^{-ik(u+L)}\\
\hat{T}_L \tilde{f}(k)=e^{-ikL} \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} du\, f(u) e^{-iku}\\
\hat{T}_L \tilde{f}(k)=e^{-ikL} \tilde{f}(k)
$$

We can see that translating $f(x)$ by $L$ will scale $\tilde{f}(k)$ by $e^{-ikL}$.

### (f)

Next, use parts (c) and (e) to determine how $\hat{D}$ will acts on $\tilde{f}(k)$.

$$
\hat{T}_L \tilde{f}(k)=e^{-ikL} \tilde{f}(k)\\
e^{-L\hat{D}} \tilde{f}(k)=e^{-ikL} \tilde{f}(k)\\
(\hat{1}-L\hat{D}+\mathcal{O}(L^2)) \tilde{f}(k)=e^{-ikL} \tilde{f}(k)\\
(\hat{1}-L\hat{D}+\mathcal{O}(L^2)) \tilde{f}(k)=(1-ikL+\mathcal{O}(L^2))\tilde{f}(k)\\
$$

Comparing the coefficients, we can make the assumption that

$$
-L\hat{D} \tilde{f}(k)=-ikL\tilde{f}(k)\\
\hat{D} \tilde{f}(k)=ik\tilde{f}(k)\\
$$

Quite the interesting result!

### (g)

Use the definition of the position operator and the definition of the fourier transform to determine how $\hat{x}$ acts on the fourier trasnform.

$$
\mathcal{F}\{\hat{x} f(x)\}=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, \hat{x}f(x) e^{-ikx}\\
\hat{x} \tilde{f}(k)=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, xf(x) e^{-ikx}\\
$$

Quite the interesting looking integral, and I dont think I would've been able to spot this myself, but this is how you would do it. You can group the $x$ with the exponential, which is then the derivative with respect to $k$.

$$
\hat{x} \tilde{f}(k)=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, xf(x) e^{-ikx}\\
\hat{x} \tilde{f}(k)=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, f(x) \left(xe^{-ikx}\right)\\
\hat{x} \tilde{f}(k)=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, f(x) \frac{\partial}{\partial k} \left[ie^{-ikx}\right]\\
$$

Aha! Take the derivative and $i$ out of the integral to acquire a standard fourier transform.

$$
\hat{x} \tilde{f}(k)=\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, f(x) \frac{\partial}{\partial k} \left[ie^{-ikx}\right]\\
\hat{x} \tilde{f}(k)= i\frac{\partial}{\partial k}\left[  \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\, f(x) e^{-ikx}\right]\\
\hat{x} \tilde{f}(k)= i\frac{\partial}{\partial k}\left[\tilde{f}(k) \right]\\
\hat{x} \tilde{f}(k)= i\partial_k\tilde{f}(k)\\
$$

Quite the fenomana isnt it?

### (h)

This part wanted me to verify that $[\hat{D},\hat{x}] = 1$ holds even if acted upon $f(x)$ or $\tilde{f}(k)$. I do not feel like proving this, I already know that commutator results are independant of the functions they are applied to.
