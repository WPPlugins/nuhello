import { create } from 'zustand'

import { SetupStep } from '@/models/setup.interfaces'

const SETUP_KEY = 'nuhello_setup_step'

interface ISetupState {
  step: SetupStep
  advanceTo: (step: SetupStep) => void
}

function isSetupStep(value: string): value is SetupStep {
  return Object.values(SetupStep).includes(value as SetupStep)
}

function readStoredStep() {
  try {
    const stored = window.localStorage.getItem(SETUP_KEY) ?? ''
    return isSetupStep(stored) ? stored : SetupStep.PickChatbot
  } catch {
    return SetupStep.Done
  }
}

function writeStoredStep(step: SetupStep) {
  try {
    window.localStorage.setItem(SETUP_KEY, step)
  } catch {
    return
  }
}

export const useSetupStore = create<ISetupState>((set) => ({
  step: readStoredStep(),
  advanceTo: (step) => {
    writeStoredStep(step)
    set({ step })
  },
}))
