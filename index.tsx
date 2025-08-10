import { Navigation } from "@/components/Navigation";
import { Dashboard } from "@/components/Dashboard";
import heroImage from "@/assets/fintech-hero.jpg";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Lock, Zap, Globe, CheckCircle, Star } from "lucide-react";
import { useState } from "react";

const Index = () => {
const [showDashboard, setShowDashboard] = useState(false);

if (showDashboard) {
return (
<div className="min-h-screen bg-background">
    <Navigation />
    <main className="container mx-auto px-4 py-6 max-w-7xl">
        <Dashboard />
    </main>
</div>
);
}

return (
<div className="min-h-screen bg-background">
    {/* Hero Section */}
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
        <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left">
                    <h1
                        className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        PayoutPath
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                        The future of payments is here. Send, receive, and manage your money with
                        enterprise-grade security and lightning-fast transactions.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Button variant="hero" size="lg" className="text-lg px-8 py-6" onClick={()=>
                            setShowDashboard(true)}
                            >
                            Open Dashboard
                        </Button>
                        <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                            Learn More
                        </Button>
                    </div>
                </div>
                <div className="relative">
                    <img src={heroImage} alt="PayoutPath financial platform" className="rounded-2xl shadow-elevated" />
                    <div
                        className="absolute -top-4 -right-4 bg-success text-success-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                        ✓ Bank-Grade Security
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Features Section */}
    <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-4">Built for Modern Finance</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Experience the next generation of financial technology with enterprise security and consumer
                    simplicity.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                {
                icon: Shield,
                title: "Bank-Grade Security",
                description: "Multi-layer encryption, KYC verification, and regulatory compliance protect your funds."
                },
                {
                icon: Zap,
                title: "Instant Transfers",
                description: "Send money anywhere in seconds with real-time settlement and confirmation."
                },
                {
                icon: Globe,
                title: "Global Reach",
                description: "Support for multiple currencies and international transfers with competitive rates."
                },
                {
                icon: Lock,
                title: "Privacy First",
                description: "Your financial data is encrypted and never shared without your explicit consent."
                },
                {
                icon: CheckCircle,
                title: "KYC Verified",
                description: "Streamlined identity verification process that takes minutes, not days."
                },
                {
                icon: Star,
                title: "Premium Support",
                description: "24/7 customer support with dedicated account managers for business clients."
                }
                ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-8">
                        <div
                            className="mx-auto mb-6 w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                            <Icon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </CardContent>
                </Card>
                );
                })}
            </div>
        </div>
    </section>

    {/* CTA Section */}
    <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Finances?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Join thousands of users who trust PayoutPath for their financial needs.
                Get started in minutes with our streamlined onboarding process.
            </p>
            <Button variant="hero" size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6"
                onClick={()=> setShowDashboard(true)}
                >
                Start Your Journey
            </Button>
        </div>
    </section>
</div>
);
};

export default Index;