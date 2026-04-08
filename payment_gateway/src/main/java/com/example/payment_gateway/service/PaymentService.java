package com.example.payment_gateway.service;

import com.example.payment_gateway.dto.PaymentRequest;
import com.example.payment_gateway.model.Transaction;
import com.example.payment_gateway.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class PaymentService {

    @Autowired
    private TransactionRepository transactionRepository;

    public String processPayment(PaymentRequest request) {

        Transaction txn = new Transaction();
        txn.setAmount(request.getAmount());
        txn.setStatus("SUCCESS");
        txn.setTransactionId(UUID.randomUUID().toString());

        transactionRepository.save(txn);

        return "Payment Successful: " + txn.getTransactionId();
    }
}