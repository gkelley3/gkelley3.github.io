---
layout: default
title: Home
---

# Engineering Portfolio

Welcome to my personal engineering portfolio.

Electrical Engineering and Physics student
with interests in control theory, underactuated
robotics, dynamical systems, and multidisciplinary
engineering design and integration.

## Project Areas

- Robotics and Control Systems
- Electromechanical and Mechatronic Systems
- Electronics and PCB Design
- Mechanical Design and 3D Printing

## About Me

I'm a recent EE graduate, currently working
towards my Master's degree. I wanted to make a
website that acts as a portfolio since I've done
a bunch of cool stuff that's worth archiving on
the internet.

My interests lie predominantly in control theory
and underactuated robotics, although I have dabbled in
PCB design, electromechanical system integration, and
medical signal processing.

I'm slowly but surely progessing towards becoming a
full-on "maker" but right now I'd still consider
myself to be a jack of many trades. I spend a lot
of my time in the garage doing hobby woodworking,
where I like to use my 3D printer and soldering
iron to create some interesting things that don't
exist comercially. So I've got some personal
experience using fabrication machinery, it's
just that my acceptable tolerance is $\pm 1/32$",
which may extensively offend some people.

Assembly and design intent are some areas of the
design pipeline that are still somewhat unintuitive to me.
I'm hoping that as I update and flesh out this portfolio,
I'll be able to reflect on what went well and what didn't
in each of my projects, with intent to learn from specific
desicions and convey some of the learning opportunities
in future projects.

## Mathematical Rendering Test

### Inline mathematics

Consider a state vector $$\mathbf{x}\in\mathbb{R}^n$$
and a control input $$\mathbf{u}\in\mathbb{R}^m$$.

### Nonlinear dynamics

$$
\dot{\mathbf{x}} = f(\mathbf{x},\mathbf{u})
$$

### Linear time-varying system

$$
\begin{aligned}
\dot \xi_{\mathbf{x}}(t)
  &= A(t)\xi_\mathbf{x}(t)
     + B(t)\xi_\mathbf{u}(t) \\
\xi_\mathbf{y}(t)
  &= C(t)\xi_\mathbf{x}(t)
     + D(t)\xi_\mathbf{u}(t)
\end{aligned}
$$

### Custom matrix macro

$$
A = \bmat{
    0 & 1 \\
    -k/m & -c/m
}
$$

### Equation numbering and referencing

$$
\begin{equation}
    \dot{\mathbf{x}} = A\mathbf{x}+B\mathbf{u}
    \label{eq:state-space}
\end{equation}
$$

Equation \eqref{eq:state-space} describes
a continuous-time linear system.

### Controllability Gramian

$$
W_c(t_0,t_f) =
\int_{t_0}^{t_f}
\Phi(t_f,\tau)
B(\tau)B^{\mathsf{T}}(\tau)
\Phi^{\mathsf{T}}(t_f,\tau)
\diff\tau
$$
