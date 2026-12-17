import { AnimatePresence, motion } from 'framer-motion'
import { AppHeader } from './components/AppHeader'
import { SourcePreviewModal } from './components/SourcePreviewModal'
import { IntakeScreen } from './screens/IntakeScreen'
import { ResearchScreen } from './screens/ResearchScreen'
import { ReviewScreen } from './screens/ReviewScreen'
import { DemoProvider, useDemo } from './state/demo'

function Stage() {
  const { state } = useDemo()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${state.stage}-${state.runId}`}
        className="min-h-0 flex-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {state.stage === 'intake' && <IntakeScreen />}
        {state.stage === 'research' && <ResearchScreen />}
        {state.stage === 'review' && <ReviewScreen />}
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <DemoProvider>
      <div className="flex h-dvh flex-col overflow-hidden">
        <AppHeader />
        <Stage />
        <SourcePreviewModal />
      </div>
    </DemoProvider>
  )
}
