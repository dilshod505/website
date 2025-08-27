import { Play, Star, Users, Award, CheckCircle } from "lucide-react"
import Image from "next/image"
import {Badge, Button, Card, Input} from "antd";

export default function IELTSLandingPage() {
    return (
        <div className="min-h-screen bg-background">
            <div className="fixed right-4 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
                <div className="relative">
                    <div className="w-24 h-32 rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-6 hover:rotate-3 transition-transform duration-300">
                        <Image
                            src="/images/men-2.jpg"
                            alt="IELTS Instructor"
                            width={96}
                            height={128}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                </div>
            </div>

            <header className="bg-white/95 backdrop-blur-sm border-b border-border/50 px-4 py-3 sticky top-0 z-20">
                <div className="mx-auto max-w-6xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Image src="/images/vision.png" alt="Vision" width={120} height={40} className="h-8 w-auto" />
                    </div>
                    <Button size="large" className="bg-primary hover:bg-primary/90">
                        Bog&apos;lanish
                    </Button>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/5 px-4 py-16 md:py-24 overflow-hidden">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 hidden md:block">
                    <Image
                        src="/images/men-1.jpg"
                        alt="Background"
                        width={400}
                        height={600}
                        className="w-80 h-auto object-cover"
                    />
                </div>

                <div className="mx-auto max-w-4xl text-center relative z-10">
                    <Badge className="mb-6 bg-primary/10 text-primary hover:bg-primary/20">
                        🇺🇸 IELTS 8.5 SOHIBI SHOXRUXBEK OLIMOV
                    </Badge>

                    <h1 className="mb-6 text-4xl font-bold leading-tight text-foreground md:text-6xl text-balance">
                        <span className="text-primary">IELTS</span>dan yuqori ball olish{" "}
                        <span className="text-accent">metodikasini</span> o&apos;rganishni istasangiz
                    </h1>

                    <p className="mb-8 text-lg text-muted-foreground md:text-xl text-pretty">
                        Bu videoni ko&apos;rishdan avval IELTS sindirishni loyihalari ko&apos;magi!
                    </p>

                    {/* Video Player */}
                    {/* Video Player */}
                    <div className="relative mx-auto mb-8 max-w-2xl overflow-hidden rounded-xl bg-card shadow-2xl" id={'#video'}>
                        <div className="aspect-video">
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube.com/embed/mlXwbaZn56g?rel=0&modestbranding=1"
                                title="IELTS Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>

                    <p
                        className="bg-destructive hover:bg-destructive/90 text-destructive-foreground px-8 py-3 text-lg font-semibold transition-transform"
                    >
                        DARHOL VIDEONI BEPUL KO&apos;RING, BU SIZ UCHUN MUHIM!
                    </p>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="px-4 py-16">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                            Bu sahifani o&apos;qiyotgan ekansiz, istez motiv olishingiz oynalanishingiz va qo&apos;lingizdan ishlash natijalari
                            olib boradigan ustoz qidiryotganingizni bildiradi.
                        </h2>
                        <p className="text-xl text-accent font-semibold italic">Sizni oldingizda 2 ta yo&apos;l bor</p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        {/* Left Path */}
                        <Card className="border-destructive/20 bg-gradient-to-br from-destructive/5 to-destructive/10 hover:shadow-lg transition-shadow">
                                <div className="mb-6 flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive text-destructive-foreground">
                                        ❌
                                    </div>
                                    <h3 className="text-xl font-bold text-destructive">Birinchisi</h3>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">
                                    Sahifani yopib ketish va o&apos;zingizcha harakat qilish. Natijada esa 5.5 balldan o&apos;ta olmay qolish va
                                    maqsadlaringizga erishishda davom etish.
                                </p>
                        </Card>

                        {/* Right Path */}
                        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10 hover:shadow-lg transition-shadow">
                                <div className="mb-6 flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                        ✅
                                    </div>
                                    <h3 className="text-xl font-bold text-primary">Ikkinchisi</h3>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">
                                    Ushbu videoni to&apos;liq ko&apos;rish va o&apos;rganish orqali 5.5-6.0 balldan 7.0+ ballgacha ko&apos;tarilish va kutish
                                    vaqti yordamida 5.5-6.0 ballgacha erishish imkoniyatiga ega bo&apos;lish.
                                </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Registration Section */}
            <section className="bg-muted/50 px-4 py-16">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                            IELTS BALLLARINGIZ 2 OYDA 6.5-7 BALL OSHIRISH
                        </h2>
                        <p className="text-lg text-muted-foreground">UCHUN HOZIROQ FORMANI TO&apos;LDIRING</p>
                        <p className="text-sm text-muted-foreground mt-2">
                            OPERATORLARIMIZ BOG&apos;LANIB, KURS HAQIDA MA&apos;LUMOT BERISHADI.
                        </p>
                    </div>

                    <Card className="mx-auto max-w-md bg-destructive shadow-2xl">
                            <div className="mb-6 flex items-center gap-4">
                                <div className="h-16 w-16 overflow-hidden rounded-full bg-card border-4 border-white">
                                    <Image
                                        src="/images/men-5.jpg"
                                        alt="Operator"
                                        width={64}
                                        height={64}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="text-sm text-destructive-foreground/80 font-medium">Operator 1</p>
                                    <div className="flex items-center gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <form className="space-y-4">
                                <Input
                                    placeholder="Ismingiz"
                                    className="bg-card border-card-foreground/20 text-card-foreground placeholder:text-muted-foreground h-12"
                                />
                                <Input
                                    placeholder="+998 (__) ___-__-__"
                                    className="bg-card border-card-foreground/20 text-card-foreground placeholder:text-muted-foreground h-12"
                                />
                                <p className="text-xs text-destructive-foreground/70 text-center">
                                    Malumotlaringiz 100% xavfsiz va uchinchi shaxslarga berilmaydi
                                </p>
                                <Button
                                    className="w-full bg-card text-card-foreground hover:bg-card/90 font-semibold h-12 hover:scale-105 transition-transform"
                                    size="large"
                                >
                                    RO&apos;YXATDAN O&apos;TISH
                                </Button>
                            </form>
                    </Card>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="px-4 py-16">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                            O&apos;quvchilarimizning Muvaffaqiyatlari
                        </h2>
                        <p className="text-lg text-muted-foreground">Bizning kursimizni tugatgan o&apos;quvchilar fikrlari</p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        <Card className="bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-primary/20">
                                        <Image
                                            src="/images/men-3.jpg"
                                            alt="Student"
                                            width={48}
                                            height={48}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">Aziz</p>
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    5.5 balldan 7.5 ballgacha ko&apos;tarildim. Shoxruxbek ustozning metodikasi juda samarali!
                                </p>
                        </Card>

                        <Card className="bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-primary/20">
                                        <Image
                                            src="/images/men-4.jpg"
                                            alt="Student"
                                            width={48}
                                            height={48}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">Bobur</p>
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    2 oyda 6.0 dan 8.0 ballgacha yetdim. Eng yaxshi IELTS kursi!
                                </p>
                        </Card>

                        <Card className="bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 md:col-span-2 lg:col-span-1">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-primary/20">
                                        <Image
                                            src="/images/men-1.jpg"
                                            alt="Student"
                                            width={48}
                                            height={48}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">Sardor</p>
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    Kanadaga o&apos;qishga ketdim. 7.5 ball olganim uchun grant oldim!
                                </p>
                        </Card>
                    </div>
                </div>
            </section>

            <section className="px-4 py-16 bg-muted/30">
                <div className="mx-auto max-w-6xl">
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="text-center group">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                <Award className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="mb-2 text-3xl font-bold text-primary">8.5</h3>
                            <p className="text-muted-foreground font-medium">IELTS Ball</p>
                        </div>

                        <div className="text-center group">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                                <Users className="h-8 w-8 text-accent" />
                            </div>
                            <h3 className="mb-2 text-3xl font-bold text-accent">1000+</h3>
                            <p className="text-muted-foreground font-medium">Muvaffaqiyatli o&apos;quvchilar</p>
                        </div>

                        <div className="text-center group">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                <CheckCircle className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="mb-2 text-3xl font-bold text-primary">95%</h3>
                            <p className="text-muted-foreground font-medium">Muvaffaqiyat darajasi</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-card px-4 py-8 border-t border-border">
                <div className="mx-auto max-w-4xl text-center">
                    <p className="text-sm text-muted-foreground">
                        © 2024 IELTS 8.5 Shoxruxbek Olimov. Barcha huquqlar himoyalangan.
                    </p>
                </div>
            </footer>
        </div>
    )
}
