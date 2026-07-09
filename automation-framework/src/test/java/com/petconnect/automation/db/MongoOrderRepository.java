package com.petconnect.automation.db;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.petconnect.automation.config.ConfigReader;
import org.bson.Document;
import org.bson.types.ObjectId;

import static com.mongodb.client.model.Filters.and;
import static com.mongodb.client.model.Filters.eq;

public class MongoOrderRepository implements AutoCloseable {
    private final MongoClient mongoClient;
    private final MongoCollection<Document> petOrders;

    public MongoOrderRepository() {
        mongoClient = MongoClients.create(ConfigReader.get("mongo.uri"));
        MongoDatabase database = mongoClient.getDatabase(ConfigReader.get("mongo.database"));
        petOrders = database.getCollection(ConfigReader.get("mongo.pet.orders.collection"));
    }

    public boolean isBookedByBuyer(String orderId, String buyerUserId) {
        Document order = petOrders.find(and(
                eq("_id", new ObjectId(orderId)),
                eq("soldBool", true),
                eq("buyer", new ObjectId(buyerUserId))
        )).first();
        return order != null;
    }

    @Override
    public void close() {
        mongoClient.close();
    }
}
