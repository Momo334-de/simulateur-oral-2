import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Award, Users, Zap, ArrowRight, CheckCircle } from 'lucide-react';

export const Landing: React.FC = () => {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8 text-ministry-700" />,
      title: 'Modules Structurés',
      description: 'Parcours d\'apprentissage complets et progressifs',
    },
    {
      icon: <Zap className="w-8 h-8 text-ministry-700" />,
      title: 'Tests Interactifs',
      description: 'Évaluez vos connaissances avec des QCM et exercices',
    },
    {
      icon: <Award className="w-8 h-8 text-ministry-700" />,
      title: 'Suivi de Progression',
      description: 'Visualisez vos progrès en temps réel',
    },
    {
      icon: <Users className="w-8 h-8 text-ministry-700" />,
      title: 'Assistant IA',
      description: 'Obtenez de l\'aide personnalisée à tout moment',
    },
  ];

  const benefits = [
    'Contenus conformes aux programmes officiels',
    'Apprentissage à votre rythme',
    'Ressources multimédias variées',
    'Statistiques détaillées',
    'Accessible sur tous vos appareils',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-ministry-50 via-white to-nature-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Apprenez les{' '}
                <span className="text-ministry-700">Sciences de la Vie</span> et de la{' '}
                <span className="text-nature-700">Terre</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Plateforme d'apprentissage interactive pour maîtriser la SVT de manière
                moderne et efficace
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/auth"
                  className="inline-flex items-center justify-center px-8 py-4 bg-ministry-700 text-white text-lg font-semibold rounded-xl hover:bg-ministry-800 transition-colors shadow-lg hover:shadow-xl"
                >
                  Commencer gratuitement
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  to="/modules"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-ministry-700 text-lg font-semibold rounded-xl border-2 border-ministry-700 hover:bg-ministry-50 transition-colors"
                >
                  Découvrir les modules
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-ministry-500 to-nature-500 rounded-3xl shadow-2xl flex items-center justify-center">
                <BookOpen className="w-48 h-48 text-white opacity-20" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center space-x-3">
                  <Award className="w-10 h-10 text-yellow-500" />
                  <div>
                    <p className="font-bold text-2xl text-gray-900">1,250+</p>
                    <p className="text-sm text-gray-600">Apprenants actifs</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Une plateforme complète
            </h2>
            <p className="text-xl text-gray-600">
              Tous les outils dont vous avez besoin pour réussir
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-ministry-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Pourquoi choisir Taalim Learning ?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-nature-700 flex-shrink-0" />
                    <span className="text-lg text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Prêt à commencer ?
                </h3>
                <p className="text-gray-600">
                  Créez votre compte gratuitement et accédez à tous les modules
                </p>
              </div>
              <Link
                to="/auth"
                className="block w-full px-8 py-4 bg-ministry-700 text-white text-center text-lg font-semibold rounded-xl hover:bg-ministry-800 transition-colors"
              >
                S'inscrire maintenant
              </Link>
              <p className="text-center text-sm text-gray-500 mt-4">
                Aucune carte bancaire requise
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-ministry-700 to-ministry-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Rejoignez des milliers d'apprenants
          </h2>
          <p className="text-xl text-ministry-100 mb-8">
            Commencez votre parcours d'apprentissage dès aujourd'hui
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center px-8 py-4 bg-white text-ministry-700 text-lg font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
          >
            Démarrer maintenant
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
