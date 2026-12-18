---
title: "Control of an Underactuated Brachiating Robot"
summary: "Trajectory optimization and time-varying feedback control for inclined-ladder traversal using an underactuated two-link robot."
date: 2026-12-09
status: In-progress
type: Academic

categories:
  - Robotics
  - Controls

tags:
  - Underactuation
  - Nonlinear Dynamics
  - Trajectory Optimization
  - TVLQR
  - Controllability

tools:
  - Python
  - Drake
  - MATLAB
  - Git
  - LaTeX

# thumbnail: /assets/images/projects/acromonk/thumbnail.png
featured: true
---

## Overview

This project investigates the modeling, trajectory optimization,
and feedback control of an underactuated brachiating robot
traversing an inclined ladder.

## Objectives

- Model the nonlinear dynamics of the robotic system.
- Generate dynamically feasible swing trajectories.
- Linearize the system about nominal trajectories.
- Evaluate finite-horizon controllability.
- Implement time-varying feedback control.
- Validate controller performance using nonlinear simulation.

## System Modeling

The generalized coordinates are defined as

$$
\mathbf{q} =
\begin{bmatrix}
  \theta_1 \\
  \theta_2
\end{bmatrix}.
$$

The nonlinear manipulator dynamics take the general form

$$
M(\mathbf{q})\ddot{\mathbf{q}}
+ C(\mathbf{q},\dot{\mathbf{q}})\dot{\mathbf{q}}
+ G(\mathbf{q})
= B\tau.
$$

## Control Methodology

The control strategy combines trajectory optimization
with time-varying linear quadratic regulation.

## Results

Simulation results and performance metrics will be
documented here.

## Future Work

Potential extensions and improvements will be
documented here.
