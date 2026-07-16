import React, { useState, useEffect } from "react";
import { TaskState } from "../types";

const TASK_SCENARIOS: TaskState[] = [
  {
    id: "freezing",
    label: "Fund Analysis & Account Freezing Stage",
    scenarioType: "FUND_ANALYSIS_FREEZING",
    details: {
      account: "MUHAMMAD123",
      bankAccount: "0350767339",
      conditions: "50%",
      validity: "26/10/2025",
      withdrawalRequest: "144.000 Tk.",
      freezeAmount: "25.000 Tk.",
    }
  },
  {
    id: "key-recovery",
    label: "1 Key Successfully Recovered",
    scenarioType: "KEY_RECOVERY",
    details: {
      key1: "14,040 Tk.",
      key2: "14,040 Tk.",
      key3: "14,040 Tk.",
      totalKey23: "28,040 Tk.",
      unlock: "1",
      workAccount: "Yuniaprilian",
      keySelection: "2 + 3",
      totalDeposit: "28,040 Tk.",
    }
  },
  {
    id: "bank-error",
    label: "System Detection: Wrong Bank Info",
    scenarioType: "SYSTEM_DETECTION_BANK_ERROR",
    details: {
      account: "MUHAMMAD123",
      name: "MUHAMMAD ARSYIND",
      bankName: "NAGAD",
      bankNumber: "0354678965",
      balance: "1.500 Tk.",
      unlockPrice: "2.000 Tk.",
      frequency: "3",
      total: "6.000 Tk.",
      time: "19.01 PM",
      creditValue: "100",
      providedAmount: "20,000 Tk.",
      specifiedAmount: "19,500 Tk."
    }
  },
  {
    id: "withdrawal-violation",
    label: "System Detection: Rule Violation",
    scenarioType: "SYSTEM_DETECTION_WITHDRAWAL_VIOLATION",
    details: {
      account: "MUHAMMAD123",
      name: "MUHAMMAD ARSYIND",
      bankName: "NAGAD",
      bankNumber: "0354678965",
      balance: "70.200 Tk.",
      unlockPrice: "14.040 Tk.",
      frequency: "3",
      total: "84.240 Tk.",
      time: "19.01 PM",
      creditValue: "100",
      providedAmount: "70,200 Tk.",
      specifiedAmount: "70,100 Tk."
    }
  },
  {
    id: "activated-countdown",
    label: "System Has Been Activated Countdown",
    scenarioType: "SYSTEM_ACTIVATED_COUNTDOWN",
    details: {
      start: "16.43",
      end: "16.48",
      group: "GROUP TASK",
      amount: "14.000 Tk.",
      commission: "50%"
    }
  },
  {
    id: "reservation-contract",
    label: "Task Reservation Contract",
    scenarioType: "TASK_RESERVATION_CONTRACT",
    details: {
      account: "Yuniaprilian",
      amount: "14.000 Tk.",
      commission: "50%",
    }
  },
  {
    id: "suspended-withdrawal",
    label: "Fund Analysis: Suspended/Rejected",
    scenarioType: "SUSPENDED_WITHDRAWALS_ERROR",
    details: {
      account: "MUHAMMAD123",
      bankAccount: "0350767339",
      conditions: "50%",
      validity: "26/10/2025",
      withdrawalRequest: "14.000 Tk.",
    }
  }
];

export default function TaskContractView() {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(300); // 5 minute countdown
  const currentScenario = TASK_SCENARIOS[activeScenarioIdx];

  // Simple countdown timer for activated states
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 300));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeScenarioIdx]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const tabsList = [
    "BANK ACCOUNT",
    "WORKING TIME",
    "JOB DETAILS",
    "VIP JOBS",
    "ACCOUNT STATUS",
    "ACCOUNT PACKAGE",
    "PRODUCT PACKAGE",
    "ABOUT DARAZ"
  ];

  return (
    <div className="w-full flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Top Selector to pick state matches in screenshots */}
      <div className="bg-slate-50/80 p-4 rounded-t-2xl border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-sm font-bold text-slate-800">Task Contract Status Simulator</h2>
          <p className="text-xs text-slate-400 font-medium">Pick any of the exact contract views from the screenshots</p>
        </div>
        <select
          value={activeScenarioIdx}
          onChange={(e) => setActiveScenarioIdx(Number(e.target.value))}
          className="text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700 outline-none shadow-sm transition-all"
        >
          {TASK_SCENARIOS.map((sc, i) => (
            <option key={sc.id} value={i}>
              {sc.label}
            </option>
          ))}
        </select>
      </div>

      {/* Task contract layout header */}
      <div className="bg-slate-900 text-white py-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-4 flex flex-col justify-between">
            <div className="h-0.5 w-full bg-white opacity-95"></div>
            <div className="h-0.5 w-full bg-white opacity-95"></div>
            <div className="h-0.5 w-full bg-white opacity-95"></div>
          </div>
          <span className="font-extrabold tracking-wider uppercase text-xs text-slate-200">Task Contract System</span>
        </div>
        <span className="text-[10px] bg-blue-600/35 text-blue-300 border border-blue-500/20 px-2.5 py-1 rounded font-bold font-mono">
          SECURE CONNECTION
        </span>
      </div>

      {/* Sub tabs matching screenshots */}
      <div className="bg-slate-50 border-b border-slate-200 overflow-x-auto select-none">
        <div className="flex gap-1.5 p-1.5 min-w-max">
          {tabsList.map((tab, i) => (
            <span
              key={i}
              className={`text-[9px] font-bold px-3 py-2 border rounded-lg cursor-pointer transition-colors ${
                i === 4
                  ? "bg-white text-blue-600 border-slate-200 shadow-sm"
                  : "bg-slate-50 text-slate-500 border-transparent hover:bg-white hover:text-slate-800"
              }`}
            >
              {tab}
            </span>
          ))}
        </div>
      </div>

      {/* Main Container */}
      <div className="p-5 bg-slate-50/50 flex-grow min-h-[500px] flex flex-col justify-between">
        
        {/* RENDER SCENARIO 1: FUND_ANALYSIS_FREEZING */}
        {currentScenario.scenarioType === "FUND_ANALYSIS_FREEZING" && (
          <div className="border border-slate-200/80 rounded-2xl bg-white p-5 max-w-4xl mx-auto w-full shadow-sm">
            <h3 className="text-center font-extrabold text-slate-800 text-lg md:text-xl tracking-wider mb-4 border-b border-slate-100 pb-2">
              FUND ANALYSIS AND WITHDRAWAL SYSTEM
            </h3>

            {/* Table */}
            <div className="border border-slate-200 rounded-xl overflow-hidden mb-6">
              <div className="grid grid-cols-2 border-b border-slate-100 bg-slate-50/50">
                <span className="font-bold text-xs p-3 border-r border-slate-200 text-slate-500">ACCOUNT :</span>
                <span className="font-mono text-xs p-3 font-bold text-slate-800">{currentScenario.details.account}</span>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100">
                <span className="font-bold text-xs p-3 border-r border-slate-200 text-slate-500">BANK ACCOUNT :</span>
                <span className="font-mono text-xs p-3 font-bold text-slate-800">{currentScenario.details.bankAccount}</span>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100 bg-slate-50/50">
                <span className="font-bold text-xs p-3 border-r border-slate-200 text-slate-500">ACCOUNT CONDITIONS :</span>
                <span className="font-mono text-xs p-3 font-bold text-red-600 bg-red-50/50 rounded-sm">{currentScenario.details.conditions}</span>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100">
                <span className="font-bold text-xs p-3 border-r border-slate-200 text-slate-500">VALIDITY PERIOD :</span>
                <span className="font-mono text-xs p-3 font-bold text-slate-800">{currentScenario.details.validity}</span>
              </div>
              <div className="grid grid-cols-2 bg-slate-50/50">
                <span className="font-bold text-xs p-3 border-r border-slate-200 text-slate-500">WITHDRAWAL REQUEST :</span>
                <span className="font-mono text-xs p-3 font-bold text-red-600">{currentScenario.details.withdrawalRequest}</span>
              </div>
            </div>

            {/* Explanatory Frozen message */}
            <div className="p-4 bg-amber-50/70 border-l-4 border-amber-500 rounded-r-xl text-xs md:text-sm text-amber-900 font-semibold leading-relaxed mb-6">
              The following is the current condition of the User's work account. The member's work account is currently in the <span className="text-red-600 font-bold underline">freezing stage</span>, set funds in the amount of <span className="text-red-600 font-black underline">{currentScenario.details.freezeAmount}</span> currently to restore all data and balance information.
            </div>

            {/* Bottom info section */}
            <div className="bg-slate-900 text-white p-4 rounded-xl flex flex-col md:flex-row justify-between items-center text-xs gap-3">
              <div>
                <div>ACCOUNT : <span className="font-bold font-mono text-blue-400">{currentScenario.details.account}</span></div>
                <div>FINAL ASSIGNMENT : <span className="font-semibold text-slate-200 uppercase">1 Task 3 Order [2 Item]</span></div>
              </div>
              <div>
                <div>COMMISSION RATE : <span className="font-bold text-blue-400 font-mono">20%</span></div>
                <div>START DATE : <span className="font-mono text-slate-300">07/10/2025</span></div>
              </div>
            </div>
          </div>
        )}

        {/* RENDER SCENARIO 2: KEY_RECOVERY */}
        {currentScenario.scenarioType === "KEY_RECOVERY" && (
          <div className="border border-slate-200/80 rounded-2xl bg-white p-5 max-w-4xl mx-auto w-full shadow-sm text-center">
            {/* Lock Checked Icon */}
            <div className="flex justify-center my-4">
              <div className="w-20 h-20 bg-slate-50 rounded-full border border-slate-200 flex items-center justify-center relative shadow-inner">
                {/* Visual lock with a checkmark */}
                <div className="w-10 h-10 border-4 border-slate-900 rounded-t-full absolute top-2"></div>
                <div className="w-12 h-10 bg-white border-4 border-slate-900 rounded absolute bottom-2 z-10 flex items-center justify-center">
                  <span className="text-emerald-600 font-black text-lg">✓</span>
                </div>
              </div>
            </div>

            <h3 className="font-black text-slate-800 text-lg md:text-xl tracking-wider mb-6 uppercase">
              1 KEY HAS BEEN SUCCESSFULLY RECOVERED
            </h3>

            {/* Key Grid Table */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
              <div className="border border-slate-200 p-3 bg-slate-50 flex justify-between rounded-xl">
                <span className="font-bold text-xs text-slate-500">KEY 1: COMPLETE</span>
                <span className="font-mono text-xs font-bold text-emerald-600">{currentScenario.details.key1}</span>
              </div>
              <div className="border border-slate-200 p-3 bg-slate-50 flex justify-between rounded-xl">
                <span className="font-bold text-xs text-slate-500">UNLOCK :</span>
                <span className="font-mono text-xs font-bold text-blue-600">{currentScenario.details.unlock}</span>
              </div>
              <div className="border border-rose-200 p-3 bg-rose-50/50 flex justify-between rounded-xl">
                <span className="font-bold text-xs text-rose-700">KEY 2: NOT YET PAID</span>
                <span className="font-mono text-xs font-bold text-rose-600">{currentScenario.details.key2}</span>
              </div>
              <div className="border border-slate-200 p-3 bg-slate-50 flex justify-between rounded-xl">
                <span className="font-bold text-xs text-slate-500">WORK ACCOUNT :</span>
                <span className="font-mono text-xs font-bold text-slate-800">{currentScenario.details.workAccount}</span>
              </div>
              <div className="border border-rose-200 p-3 bg-rose-50/50 flex justify-between rounded-xl">
                <span className="font-bold text-xs text-rose-700">KEY 3: NOT YET PAID</span>
                <span className="font-mono text-xs font-bold text-rose-600">{currentScenario.details.key3}</span>
              </div>
              <div className="border border-slate-200 p-3 bg-slate-50 flex justify-between rounded-xl">
                <span className="font-bold text-xs text-slate-500">KEY :</span>
                <span className="font-mono text-xs font-bold text-blue-600">{currentScenario.details.keySelection}</span>
              </div>
              <div className="border border-slate-200 p-3 bg-amber-50/60 flex justify-between rounded-xl md:col-span-2">
                <span className="font-bold text-xs text-amber-800">KEY Y3: TOTAL PAYMENT KEY 2+3</span>
                <span className="font-mono text-xs font-bold text-red-600">{currentScenario.details.totalKey23}</span>
              </div>
              <div className="border border-emerald-200 p-3 bg-emerald-50/60 flex justify-between rounded-xl md:col-span-2">
                <span className="font-bold text-xs text-emerald-800">TOTAL DEPOSIT :</span>
                <span className="font-mono text-xs font-bold text-emerald-700 font-black">{currentScenario.details.totalDeposit}</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 mt-6 uppercase tracking-wider font-mono font-bold">
              System verification sequence: complete
            </p>
          </div>
        )}

        {/* RENDER SCENARIO 3 & 4: SYSTEM_DETECTION_BANK_ERROR & SYSTEM_DETECTION_WITHDRAWAL_VIOLATION */}
        {(currentScenario.scenarioType === "SYSTEM_DETECTION_BANK_ERROR" ||
          currentScenario.scenarioType === "SYSTEM_DETECTION_WITHDRAWAL_VIOLATION") && (
          <div className="border border-rose-200/80 rounded-2xl bg-white p-5 max-w-4xl mx-auto w-full shadow-sm">
            {/* Header / Hazard Signs */}
            <div className="flex items-center justify-center gap-3 text-rose-600 mb-2">
              <span className="text-xl">⚠️</span>
              <h3 className="font-black text-center text-lg tracking-widest uppercase text-slate-800">SYSTEM DETECTION WARNING</h3>
              <span className="text-xl">⚠️</span>
            </div>

            <p className="text-[10px] text-center text-rose-500 font-mono tracking-wider uppercase border-b border-rose-100 pb-2.5 mb-4 font-bold">
              Security Protocol Level 3 Override Active
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left Column: Data Table */}
              <div className="lg:col-span-5 border border-slate-200 rounded-xl overflow-hidden text-xs">
                <div className="bg-slate-50 p-3 font-bold text-slate-600 border-b border-slate-200 flex justify-between">
                  <span>ACCOUNT OVERVIEW</span>
                  <span className="font-mono text-rose-600 font-black">07-10-2025</span>
                </div>
                <div className="grid grid-cols-5 border-b border-slate-100">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">ID ACCOUNT</span>
                  <span className="col-span-3 p-2.5 font-mono font-semibold text-slate-800">{currentScenario.details.account}</span>
                </div>
                <div className="grid grid-cols-5 border-b border-slate-100 bg-slate-50/30">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">NAME</span>
                  <span className="col-span-3 p-2.5 font-mono font-bold text-slate-800">{currentScenario.details.name}</span>
                </div>
                <div className="grid grid-cols-5 border-b border-slate-100">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">BANK NAME</span>
                  <span className="col-span-3 p-2.5 font-mono text-slate-800">{currentScenario.details.bankName}</span>
                </div>
                <div className="grid grid-cols-5 border-b border-slate-100 bg-slate-50/30">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">BANK ACCOUNT NUMBER</span>
                  <span className="col-span-3 p-2.5 font-mono text-slate-800">{currentScenario.details.bankNumber}</span>
                </div>
                <div className="grid grid-cols-5 border-b border-slate-100">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">BALANCE</span>
                  <span className="col-span-3 p-2.5 font-mono font-black text-rose-600">{currentScenario.details.balance}</span>
                </div>
                <div className="grid grid-cols-5 border-b border-slate-100 bg-slate-50/30">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">UNLOCK PRICE</span>
                  <span className="col-span-3 p-2.5 font-mono font-bold text-blue-600">{currentScenario.details.unlockPrice}</span>
                </div>
                <div className="grid grid-cols-5 border-b border-slate-100">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">FREQUENCY</span>
                  <span className="col-span-3 p-2.5 font-mono text-slate-800">{currentScenario.details.frequency}</span>
                </div>
                <div className="grid grid-cols-5 border-b border-slate-100 bg-slate-50/30">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">TOTAL</span>
                  <span className="col-span-3 p-2.5 font-mono font-bold text-slate-800">{currentScenario.details.total}</span>
                </div>
                <div className="grid grid-cols-5 border-b border-slate-100">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">TIME</span>
                  <span className="col-span-3 p-2.5 font-mono text-slate-800">{currentScenario.details.time}</span>
                </div>
                <div className="grid grid-cols-5 bg-slate-50/30">
                  <span className="col-span-2 p-2.5 font-bold text-slate-500 border-r border-slate-200">CREDIT VALUE</span>
                  <span className="col-span-3 p-2.5 font-mono font-bold text-blue-600">{currentScenario.details.creditValue}</span>
                </div>
              </div>

              {/* Right Column: Error Alert Message */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="bg-rose-50/50 border border-rose-100 rounded-xl p-4 text-center">
                  <span className="font-extrabold text-rose-700 block text-xs tracking-wider uppercase mb-3">
                    SYSTEM EXCEPTION DETECTED:
                  </span>
                  
                  {currentScenario.scenarioType === "SYSTEM_DETECTION_BANK_ERROR" ? (
                    <p className="text-xs md:text-sm font-semibold text-slate-700 leading-relaxed text-left">
                      The user has incorrectly provided bank account information, as the system attempted to withdraw the wrong amount and the wrong bank account. The amount provided was <span className="text-rose-600 font-extrabold underline">{currentScenario.details.providedAmount}</span>, while the amount specified by the system was <span className="text-rose-600 font-extrabold underline">{currentScenario.details.specifiedAmount}</span>. This caused the system to crash and the amount information was lost. <span className="text-rose-700 block mt-2 text-center font-black">(Please contact the tutor or customer service)</span>
                    </p>
                  ) : (
                    <p className="text-xs md:text-sm font-semibold text-slate-700 leading-relaxed text-left">
                      The user violated the withdrawal rules and the withdrawal amount did not match the system's specified amount. The user's withdrawal amount was <span className="text-rose-600 font-extrabold underline">{currentScenario.details.providedAmount}</span>, while the system's specified amount was <span className="text-rose-600 font-extrabold underline">{currentScenario.details.specifiedAmount}</span>. This caused the system to crash and the amount information was lost. Please deposit <span className="text-rose-600 font-extrabold underline">{currentScenario.details.unlockPrice}</span> into the account to unlock and recover data. <span className="text-rose-700 block mt-2 text-center font-black">(Please contact the tutor or customer service)</span>
                    </p>
                  )}
                </div>

                <div className="bg-slate-900 text-white rounded-xl p-4 text-center mt-4 border border-slate-800">
                  <h4 className="font-black text-xs uppercase tracking-wider text-rose-400 mb-1">COMPLIANCE NOTICE</h4>
                  <p className="text-[10px] md:text-xs font-semibold leading-relaxed uppercase text-slate-300">
                    WORK ACCOUNT IS LOCKED, FOLLOW THE TUTOR'S INSTRUCTIONS TO RESTORE WORK ACCOUNT AND WITHDRAWAL WILL BE MADE AFTER THE ORDER DATA IS BACK TO NORMAL
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RENDER SCENARIO 5: SYSTEM_ACTIVATED_COUNTDOWN */}
        {currentScenario.scenarioType === "SYSTEM_ACTIVATED_COUNTDOWN" && (
          <div className="border border-slate-200/80 rounded-2xl bg-white p-5 max-w-4xl mx-auto w-full shadow-sm">
            <h3 className="font-extrabold text-center text-slate-800 text-lg tracking-wider mb-2 border-b border-slate-100 pb-2">
              SYSTEM HAS BEEN ACTIVATED
            </h3>

            <p className="text-center font-bold text-slate-500 text-xs md:text-sm mt-3">
              Now you can wait for the system to work. Join and start logging in, don't leave the screen
            </p>

            {/* Countdown box */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 my-6 bg-slate-50 border border-slate-200 p-5 rounded-xl">
              <div className="border-r border-slate-200 pr-6 text-sm font-semibold space-y-1 text-slate-600">
                <div>Start &nbsp;: &nbsp;<span className="font-mono text-slate-800 font-black">{currentScenario.details.start}</span></div>
                <div>End &nbsp; &nbsp; : &nbsp;<span className="font-mono text-slate-800 font-black">{currentScenario.details.end}</span></div>
              </div>

              {/* Visual Clock with live dynamic timer */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border-4 border-slate-900 flex items-center justify-center relative">
                  <div className="w-1 h-4 bg-slate-900 rounded absolute origin-bottom bottom-1/2"></div>
                  <div className="w-3 h-0.5 bg-slate-900 rounded absolute origin-left left-1/2"></div>
                  <div className="w-2 h-2 bg-slate-900 rounded-full z-10"></div>
                </div>
                <div className="text-center">
                  <span className="text-2xl font-black text-blue-600 font-mono tracking-widest">{formatTimer(secondsLeft)}</span>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Time Remaining</div>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-amber-900 font-bold px-4 py-2.5 leading-relaxed bg-amber-50/60 border border-amber-200/50 rounded-lg">
              Please wait 5 minutes, the task completion time and commission processing system are in progress. Funds will be updated automatically.
            </p>

            {/* Bottom info section */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50 p-2.5 font-bold text-slate-600">
                  <span>GROUP</span>
                  <span className="font-mono text-slate-800 text-right">{currentScenario.details.group}</span>
                </div>
                <div className="grid grid-cols-2 border-b border-slate-100 p-2.5 font-bold text-slate-500">
                  <span>TASK AMOUNT</span>
                  <span className="font-mono text-blue-600 text-right">{currentScenario.details.amount}</span>
                </div>
                <div className="grid grid-cols-2 p-2.5 font-bold bg-slate-50/50 text-slate-500">
                  <span>COMMISSION</span>
                  <span className="font-mono text-blue-600 text-right">{currentScenario.details.commission}</span>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl bg-slate-900 text-white p-3 flex flex-col justify-center items-center text-center">
                <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase font-bold">CONTRACT START DATE</span>
                <span className="text-lg font-black font-mono text-blue-400 mt-1">07/10/2025</span>
              </div>
            </div>
          </div>
        )}

        {/* RENDER SCENARIO 6: TASK_RESERVATION_CONTRACT */}
        {currentScenario.scenarioType === "TASK_RESERVATION_CONTRACT" && (
          <div className="border border-slate-200/80 rounded-2xl bg-white p-5 max-w-4xl mx-auto w-full shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              
              {/* Left Details Box */}
              <div className="lg:col-span-4 border border-slate-200 rounded-xl overflow-hidden text-xs">
                <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-900 text-white p-3 font-bold">
                  <span>ACCOUNT</span>
                  <span className="font-mono text-blue-400 text-right">{currentScenario.details.account}</span>
                </div>
                <div className="grid grid-cols-2 border-b border-slate-100 p-3 font-bold text-slate-500">
                  <span>TASK AMOUNT</span>
                  <span className="font-mono text-blue-600 text-right">{currentScenario.details.amount}</span>
                </div>
                <div className="grid grid-cols-2 p-3 font-bold bg-slate-50/50 text-slate-500">
                  <span>COMMISSION</span>
                  <span className="font-mono text-blue-600 text-right">{currentScenario.details.commission}</span>
                </div>

                <div className="p-4 bg-white flex flex-col justify-center items-center border-t border-slate-200">
                  <div className="flex gap-2 items-center justify-center py-2 border-b border-slate-100 w-full">
                    <span className="text-blue-600 font-extrabold text-[10px] uppercase">daraz</span>
                    <span className="text-slate-300">|</span>
                    <span className="text-slate-800 font-extrabold text-[10px] uppercase">Alibaba Group</span>
                  </div>
                  <div className="text-[9px] text-slate-400 font-mono mt-2 text-center font-bold">Secure Escrow Protection</div>
                </div>
              </div>

              {/* Right Reservation Contract Details */}
              <div className="lg:col-span-8 border border-slate-200 rounded-xl p-5 bg-slate-50/50 text-xs md:text-sm font-semibold">
                <h3 className="text-center font-extrabold text-slate-800 text-sm md:text-base tracking-widest border-b border-slate-200 pb-2.5 mb-3.5 uppercase">
                  TASK RESERVATION CONTRACT
                </h3>

                <div className="text-slate-600 leading-relaxed text-justify space-y-3 font-medium select-text">
                  <p>
                    <span className="text-blue-600 font-extrabold block mb-1.5 uppercase">[DAILY TASKS] : → YOUR ORDER HAS BEEN CREATED. FOLLOW THE INSTRUCTIONS, THANK YOU!</span>
                    <span className="bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded font-bold">[ONE TASK, ONE WITHDRAWAL]</span> THE SYSTEM WILL AUTOMATICALLY SEND THE ORDER. PLEASE FOLLOW THE INSTRUCTIONS UNTIL FINISHED.
                  </p>
                  <p className="text-center border-y border-dashed border-slate-200 py-2 font-black uppercase text-slate-800">
                    MULTIPLE ASSIGNMENT 1ORDER 3TIMES TOTAL 3ORDERS
                  </p>
                  <p className="text-blue-600 font-extrabold text-center uppercase tracking-wider">
                    PLEASE COMPLETE THIS TASK WITHIN 1 HOUR
                  </p>
                  <p className="text-[10px] md:text-xs text-slate-400 leading-snug pt-2 font-sans border-t border-slate-200">
                    <span className="font-bold text-slate-700">CONTRACT:</span> PLEASE DEPOSIT THE AMOUNT OF THE ASSIGNMENT. IF THERE IS ANYTHING YOU DON'T UNDERSTAND IN THE ASSIGNMENT PROCESS, PLEASE CONSULT YOUR INSTRUCTOR! DURING THE ASSIGNMENT, IF THE ORDER IS NOT COMPLETED, WITHDRAWALS CANNOT BE MADE TEMPORARILY.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RENDER SCENARIO 7: SUSPENDED_WITHDRAWALS_ERROR */}
        {currentScenario.scenarioType === "SUSPENDED_WITHDRAWALS_ERROR" && (
          <div className="border border-rose-200/80 rounded-2xl bg-white p-5 max-w-4xl mx-auto w-full shadow-sm">
            <h3 className="text-center font-extrabold text-rose-600 text-lg md:text-xl tracking-wider mb-4 border-b border-rose-100 pb-2 uppercase">
              FUND ANALYSIS AND WITHDRAWAL SYSTEM
            </h3>

            {/* Table */}
            <div className="border border-slate-200 rounded-xl overflow-hidden mb-6 text-xs">
              <div className="grid grid-cols-2 border-b border-slate-100 bg-slate-50/50">
                <span className="font-bold p-3 border-r border-slate-200 text-slate-500">ACCOUNT :</span>
                <span className="font-mono p-3 font-bold text-slate-800">{currentScenario.details.account}</span>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100">
                <span className="font-bold p-3 border-r border-slate-200 text-slate-500">BANK ACCOUNT :</span>
                <span className="font-mono p-3 font-bold text-slate-800">{currentScenario.details.bankAccount}</span>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100 bg-slate-50/50">
                <span className="font-bold p-3 border-r border-slate-200 text-slate-500">ACCOUNT CONDITIONS :</span>
                <span className="font-mono p-3 font-bold text-rose-600">{currentScenario.details.conditions}</span>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100">
                <span className="font-bold p-3 border-r border-slate-200 text-slate-500">VALIDITY PERIOD :</span>
                <span className="font-mono p-3 font-bold text-slate-800">{currentScenario.details.validity}</span>
              </div>
              <div className="grid grid-cols-2 bg-slate-50/50">
                <span className="font-bold p-3 border-r border-slate-200 text-slate-500">WITHDRAWAL REQUEST :</span>
                <span className="font-mono p-3 font-bold text-rose-600">{currentScenario.details.withdrawalRequest}</span>
              </div>
            </div>

            {/* Explanatory Error message */}
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-center my-6">
              <span className="font-extrabold text-rose-700 block text-base underline uppercase mb-2">
                SYSTEM EXCEPTION DETECTED :
              </span>
              <p className="text-sm md:text-base font-black text-rose-600 leading-relaxed uppercase">
                User withdrawals are currently suspended due to an error, and account recovery is currently unavailable. Withdrawal Rejected!
              </p>
            </div>

            {/* Bottom info section */}
            <div className="bg-slate-900 text-white p-4 rounded-xl flex flex-col md:flex-row justify-between items-center text-xs gap-3">
              <div>
                <div>ACCOUNT : <span className="font-bold font-mono text-blue-400">{currentScenario.details.account}</span></div>
                <div>FINAL ASSIGNMENT : <span className="font-semibold text-slate-200 uppercase">1 TASK 1 ORDER [1 ITEM]</span></div>
              </div>
              <div>
                <div>COMMISSION RATE : <span className="font-bold text-blue-400 font-mono">20%</span></div>
                <div>START DATE : <span className="font-mono text-slate-300">07/10/2025</span></div>
              </div>
            </div>
          </div>
        )}

        {/* Support Stamps strip matching footer in Task views */}
        <div className="mt-8 border-t border-slate-200 pt-4 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-400 font-semibold gap-3 select-none">
          <div className="text-[9px] text-slate-400 font-mono tracking-wider uppercase font-bold">SUPERVISED COMPLIANCE</div>
          <div className="flex gap-2 items-center flex-wrap">
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-black border border-slate-200">actionaid</span>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-black border border-slate-200">swisscontact</span>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-black border border-slate-200">Hisense</span>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-black border border-slate-200">Daraz</span>
          </div>
        </div>
      </div>
    </div>
  );
}
