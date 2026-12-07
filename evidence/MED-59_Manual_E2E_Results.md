# MED-59 — Manual E2E evidence

2026-12-07, instructor staging environment. Source: user screenshots, transcribed; binaries not committed.

Storefront catalog, Sweat Shirt product details, cart, guest shipping form, Standard Delivery (Default), Manual Payment, review and successful order confirmation #161 observed. Admin list and detail screenshots confirm order #161, synthetic customer team02-qa@example.invalid, quantity 3, unit price VND 550000, subtotal 1650000, shipping 30000, tax and discount 0, total 1680000, paid 0, outstanding 1680000. Payment authorized, individual payment pending, fulfillment not fulfilled. Shipping and billing match. No capture or fulfillment performed in observed workflow.

Quantity change to 1 not verified; cart showed 3. Broken catalog thumbnails observed, cause not established. Manual execution only; automated E2E and cross-browser validation pending. Do not reuse order #161 for mutation. Credentials excluded.
