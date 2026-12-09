# Order 302 Admin reconciliation

Source: user-provided Admin list and detail screenshots and successful Storefront terminal output, Dec 9 2026.

Order #302, synthetic email team02-med59-1796834926156@example.invalid, Sweat Shirt quantity 1, unit and subtotal 550000 VND, shipping 30000, tax and discount zero, total 580000. Shipping address matches synthetic checkout data. Admin Authorized, payment Pending, provider pp_system_default, paid total 0, outstanding 580000, Not fulfilled. No capture or fulfillment performed.

Defect candidate: Storefront confirmation displays 580000 paid while Admin shows zero paid and awaiting payment. Proposed medium severity, root cause and intended behavior unverified. Manual reconciliation passed for identity, item, quantity, amounts and address; payment presentation discrepancy remains. Automated Admin reconciliation pending. Screenshots reviewed but not uploaded.
