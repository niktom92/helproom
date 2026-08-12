'use client';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function PricingSection() {
 const t = useTranslations('');
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'ru';

  const plans = [
    {
      title: t('oneTimeTitle'),
      price: t('oneTimePrice'),
      description: t('oneTimeDesc'),
      features: [t('oneTimeFeature1'), t('oneTimeFeature2')],
    },
    {
      title: t('monthlyTitle'),
      price: t('monthlyPrice'),
      description: t('monthlyDesc'),
      features: [t('monthlyFeature1'), t('monthlyFeature2'), t('monthlyFeature3')],
    },
  ];

  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-12">
          {t('pricingTitle')}
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{plan.title}</CardTitle>
                <p className="text-3xl font-serif text-primary">{plan.price}</p>
                <p className="text-muted">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <span className="text-primary">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href={`/${locale}/register`}>
                  <Button className="w-full">{t('choosePlan')}</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}