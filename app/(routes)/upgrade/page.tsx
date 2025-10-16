"use client"
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Star, Zap } from 'lucide-react';

const plans = [
    {
        name: "Free",
        price: "$0",
        period: "forever",
        credits: 100,
        features: [
            "100 free credits",
            "Basic image generation",
            "Standard quality",
            "Community support"
        ],
        popular: false,
        color: "border-gray-200"
    },
    {
        name: "Pro",
        price: "$19",
        period: "per month",
        credits: 1000,
        features: [
            "1,000 credits per month",
            "High-quality image generation",
            "Video generation",
            "Avatar integration",
            "Priority support",
            "Commercial license"
        ],
        popular: true,
        color: "border-blue-500"
    },
    {
        name: "Business",
        price: "$49",
        period: "per month",
        credits: 5000,
        features: [
            "5,000 credits per month",
            "Premium quality generation",
            "Bulk processing",
            "API access",
            "White-label options",
            "Dedicated support",
            "Custom avatars"
        ],
        popular: false,
        color: "border-purple-500"
    }
];

export default function UpgradePage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Choose Your Plan</h1>
                <p className="text-xl text-gray-600">Unlock the full potential of AI-powered ad generation</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {plans.map((plan, index) => (
                    <Card key={index} className={`relative ${plan.color} ${plan.popular ? 'ring-2 ring-blue-500 shadow-lg' : ''}`}>
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                <div className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                                    <Star className="h-4 w-4" />
                                    Most Popular
                                </div>
                            </div>
                        )}
                        
                        <CardHeader className="text-center pb-4">
                            <CardTitle className="text-2xl">{plan.name}</CardTitle>
                            <div className="mt-4">
                                <span className="text-4xl font-bold">{plan.price}</span>
                                <span className="text-gray-500 ml-2">/{plan.period}</span>
                            </div>
                            <CardDescription className="mt-2">
                                {plan.credits.toLocaleString()} credits included
                            </CardDescription>
                        </CardHeader>
                        
                        <CardContent>
                            <ul className="space-y-3 mb-6">
                                {plan.features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="flex items-center gap-2">
                                        <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            
                            <Button 
                                className={`w-full ${plan.popular ? 'bg-blue-500 hover:bg-blue-600' : ''}`}
                                variant={plan.popular ? 'default' : 'outline'}
                            >
                                {plan.name === 'Free' ? 'Current Plan' : 'Upgrade Now'}
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="mt-16 text-center">
                <h2 className="text-2xl font-bold mb-4">Need More Credits?</h2>
                <p className="text-gray-600 mb-6">Buy additional credits anytime without changing your plan</p>
                <div className="flex justify-center gap-4">
                    <Button variant="outline" className="flex items-center gap-2">
                        <Zap className="h-4 w-4" />
                        100 Credits - $5
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                        <Zap className="h-4 w-4" />
                        500 Credits - $20
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                        <Zap className="h-4 w-4" />
                        1000 Credits - $35
                    </Button>
                </div>
            </div>
        </div>
    );
}
