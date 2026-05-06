import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarProps {
  unavailableDates?: string[];
  selectedDate?: Date | null;
  onSelectDate: (date: Date) => void;
  readOnly?: boolean;
}

export const Calendar: React.FC<CalendarProps> = ({ 
  unavailableDates = [], 
  selectedDate, 
  onSelectDate,
  readOnly = false
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const totalDays = daysInMonth(year, month);
  const startDay = firstDayOfMonth(year, month);

  const days = [];
  for (let i = 0; i < startDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= totalDays; i++) {
    days.push(new Date(year, month, i));
  }

  const isUnavailable = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return unavailableDates.includes(dateString) || date < new Date(new Date().setHours(0,0,0,0));
  };

  const isSelected = (date: Date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString();
  };

  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));
  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <div className="w-full max-w-sm mx-auto font-sans">
      <div className="flex justify-between items-center mb-8">
        <h4 className="text-xl font-display italic">{monthNames[month]} {year}</h4>
        {!readOnly && (
          <div className="flex space-x-4">
            <button onClick={prevMonth} className="p-1 hover:opacity-50 transition-opacity"><ChevronLeft size={20} /></button>
            <button onClick={nextMonth} className="p-1 hover:opacity-50 transition-opacity"><ChevronRight size={20} /></button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-7 gap-y-4 text-center">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={`${d}-${i}`} className="text-[10px] font-sans tracking-widest uppercase opacity-40 mb-2">{d}</span>
        ))}
        
        {days.map((date, i) => {
          if (!date) return <div key={`empty-${i}`} />;
          
          const unavailable = isUnavailable(date);
          const selected = isSelected(date);

          return (
            <button
              key={date.toISOString()}
              disabled={unavailable || readOnly}
              onClick={() => onSelectDate(date)}
              className={`
                relative h-10 w-10 mx-auto flex flex-col items-center justify-center text-sm transition-all
                ${unavailable ? 'opacity-20 cursor-not-allowed' : 'hover:bg-brand-black hover:text-brand-white rounded-full'}
                ${selected ? 'bg-brand-black text-brand-white rounded-full' : ''}
              `}
            >
              <span>{date.getDate()}</span>
              {!unavailable && !selected && (
                <div className="absolute bottom-1 w-1 h-1 bg-brand-black rounded-full opacity-20" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
