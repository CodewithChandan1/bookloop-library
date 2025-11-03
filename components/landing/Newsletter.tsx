'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

export function Newsletter() {
  const [email, setEmail] = useState('')

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Card className="border-amber-200 shadow-2xl relative overflow-hidden bg-amber-50">
            {/* Content remains the same as above, but without variants */}
            <CardContent className="p-12 text-center relative">
              <div className="space-y-6">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  viewport={{ once: true }}
                >
                  <Mail className="w-12 h-12 mx-auto mb-4 text-amber-700" />
                </motion.div>

                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-3xl font-bold text-slate-800"
                >
                  Stay Updated with Our Newsletter
                </motion.h2>

                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="text-slate-600 max-w-md mx-auto text-lg"
                >
                  Get the latest updates, exclusive content, and special offers delivered directly to your inbox
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="flex gap-4 max-w-md mx-auto"
                >
                 <motion.div 
                  className="flex gap-4 max-w-md mx-auto"
                >
                  <motion.div
                    whileFocus={{
                      scale: 1.02,
                    }}
                    transition={{ duration: 0.2 }}
                    className="flex-1"
                  >
                    <Input 
                      placeholder="Enter your email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-white border-amber-300 text-slate-900 focus:border-amber-500 focus:ring-amber-500 h-12 text-base"
                    />
                  </motion.div>
                  
                  <motion.div
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <Button className="bg-amber-600 hover:bg-amber-700 text-white border border-amber-700 h-12 px-8 text-base font-semibold">
                      Subscribe
                    </Button>
                  </motion.div>
                </motion.div>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}