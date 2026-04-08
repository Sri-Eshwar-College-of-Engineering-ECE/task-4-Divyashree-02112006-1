package com.example.payment_gateway.controller;

import com.example.payment_gateway.dto.PaymentRequest;
import com.example.payment_gateway.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping("/pay")
    public String pay(@RequestBody PaymentRequest request) {
        return paymentService.processPayment(request);
    }
}