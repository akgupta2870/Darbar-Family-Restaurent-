import React, { useState } from 'react';
import { X, Calendar, Clock, Users, Crown, Sparkles, CheckCircle2, Phone, User, ShieldCheck } from 'lucide-react';
import { FirebaseService } from '../../services/firebaseService';
import { TableReservation } from '../../types';
import { useOrder } from '../../context/OrderContext';
import { NotificationService } from '../../services/notificationService';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const { restaurantSettings, showToast } = useOrder();
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    guestsCount: 4,
    date: 'Today',
    timeSlot: '8:00 PM - Dinner',
    seatingArea: 'Private Family Booth' as TableReservation['seatingArea'],
    specialOccasion: 'Family Get-Together' as NonNullable<TableReservation['specialOccasion']>,
    specialRequests: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState<TableReservation | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerName || !formData.phone) {
      showToast('Missing details', 'Please enter your name and phone number', 'info');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await FirebaseService.createTableReservation({
        customerName: formData.customerName,
        phone: formData.phone,
        email: formData.email || `${formData.customerName.toLowerCase().replace(/\s+/g, '')}@example.com`,
        guestsCount: Number(formData.guestsCount),
        date: formData.date,
        timeSlot: formData.timeSlot,
        seatingArea: formData.seatingArea,
        specialOccasion: formData.specialOccasion,
        specialRequests: formData.specialRequests,
      });

      setConfirmedReservation(res);
      showToast(
        'Table Reserved!',
        `Request saved for ${formData.guestsCount} guests at Darbar. Tap WhatsApp to confirm with the host.`,
        'success'
      );
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmedReservation(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2c1d13]/50 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#e5d8c5] flex flex-col max-h-[92vh] text-[#2c1d13]">
        {/* Modal Header */}
        <div className="bg-[#faf6ee] p-6 border-b border-[#e5d8c5] relative">
          <button
            onClick={onClose}
            aria-label="Close reservation modal"
            className="absolute top-5 right-5 p-2 rounded-full bg-white hover:bg-[#f2eadc] text-[#5c4636] hover:text-[#2c1d13] border border-[#e5d8c5] cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#fdf3dc] border border-[#e6cf98] text-[#b87d14] flex items-center justify-center">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[#b87d14] uppercase tracking-[0.16em] flex items-center gap-1.5">
                <span>Darbar Family Dining</span>
                <span className="w-1 h-1 rounded-full bg-[#b87d14]" />
                <span>Family Cabins</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#2c1d13]">
                Reserve a Family Table
              </h2>
            </div>
          </div>
          <p className="text-xs text-[#5c4636] mt-2.5 leading-relaxed">
            Where Taste Meets Royalty — reserve private family cabins, main dining hall seats, or celebration tables.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {confirmedReservation ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Reservation Request Saved
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#2c1d13] mt-3">
                  Table Requested for {confirmedReservation.customerName}
                </h3>
                <p className="text-sm text-[#5c4636] mt-1">
                  We look forward to hosting your family at Darbar Cafe &amp; Restaurant.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#faf6ee] border border-[#e5d8c5] text-left space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#ece1cf]">
                  <span className="text-[#755c47]">Assigned Space:</span>
                  <span className="font-semibold text-[#b87d14]">{confirmedReservation.tableAssigned} ({confirmedReservation.seatingArea})</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#ece1cf]">
                  <span className="text-[#755c47]">Date &amp; Time:</span>
                  <span className="font-semibold text-[#2c1d13]">{confirmedReservation.date} · {confirmedReservation.timeSlot}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#ece1cf]">
                  <span className="text-[#755c47]">Guests Count:</span>
                  <span className="font-semibold text-[#2c1d13]">{confirmedReservation.guestsCount} Guests</span>
                </div>
                {confirmedReservation.specialOccasion && confirmedReservation.specialOccasion !== 'None' && (
                  <div className="flex justify-between py-1">
                    <span className="text-[#755c47]">Occasion:</span>
                    <span className="font-semibold text-[#b87d14]">{confirmedReservation.specialOccasion}</span>
                  </div>
                )}
              </div>

              <p className="text-xs text-[#5c4636]">
                Tap <strong className="text-[#2c1d13]">WhatsApp Restaurant</strong> below to send your table request directly to our team and press Send in WhatsApp.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={NotificationService.generateWhatsAppOrderUrl(
                    restaurantSettings.whatsappNumber,
                    undefined,
                    `Hi Darbar! I would like to confirm table reservation #${confirmedReservation.id} for ${confirmedReservation.guestsCount} guests on ${confirmedReservation.date} (${confirmedReservation.timeSlot}) - ${confirmedReservation.seatingArea}. Name: ${confirmedReservation.customerName}, Phone: ${confirmedReservation.phone}`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  WhatsApp Restaurant
                </a>
                <button
                  onClick={handleReset}
                  className="py-3 px-5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4a3525] mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8f7a64] absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#e5d8c5] text-xs sm:text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none focus:border-[#b87d14] bg-[#faf6ee]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4a3525] mb-1">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8f7a64] absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#e5d8c5] text-xs sm:text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none focus:border-[#b87d14] bg-[#faf6ee]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4a3525] mb-1">
                    Number of Guests
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-[#8f7a64] absolute left-3 top-3" />
                    <select
                      value={formData.guestsCount}
                      onChange={(e) => setFormData({ ...formData, guestsCount: Number(e.target.value) })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#e5d8c5] text-xs sm:text-sm text-[#2c1d13] focus:outline-none focus:border-[#b87d14] bg-[#faf6ee]"
                    >
                      <option value={2}>2 Guests (Couples)</option>
                      <option value={4}>4 Guests (Small Family)</option>
                      <option value={6}>6 Guests (Family Table)</option>
                      <option value={8}>8 Guests (Large Family Booth)</option>
                      <option value={12}>12+ Guests (Party / Celebration)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4a3525] mb-1">
                    Seating Preference
                  </label>
                  <select
                    value={formData.seatingArea}
                    onChange={(e) => setFormData({ ...formData, seatingArea: e.target.value as TableReservation['seatingArea'] })}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#e5d8c5] text-xs sm:text-sm text-[#2c1d13] focus:outline-none focus:border-[#b87d14] bg-[#faf6ee]"
                  >
                    <option value="Private Family Booth">AC Private Family Cabin</option>
                    <option value="Main Royal Dining Hall">Main Royal Dining Hall</option>
                    <option value="First Floor Balcony View">First Floor Balcony View</option>
                    <option value="Cafe & Student Lounge">Cafe &amp; Lounge</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4a3525] mb-1">
                    Reservation Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#8f7a64] absolute left-3 top-3" />
                    <select
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#e5d8c5] text-xs sm:text-sm text-[#2c1d13] focus:outline-none focus:border-[#b87d14] bg-[#faf6ee]"
                    >
                      <option value="Today">Today</option>
                      <option value="Tomorrow">Tomorrow</option>
                      <option value="Friday Evening">Friday Evening</option>
                      <option value="Saturday Weekend">Saturday Weekend</option>
                      <option value="Sunday Family Feast">Sunday Family Feast</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4a3525] mb-1">
                    Time Slot
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#8f7a64] absolute left-3 top-3" />
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#e5d8c5] text-xs sm:text-sm text-[#2c1d13] focus:outline-none focus:border-[#b87d14] bg-[#faf6ee]"
                    >
                      <option value="1:00 PM - Family Lunch">1:00 PM - Family Lunch</option>
                      <option value="2:00 PM - Afternoon Lunch">2:00 PM - Afternoon Lunch</option>
                      <option value="7:30 PM - Early Dinner">7:30 PM - Early Dinner</option>
                      <option value="8:00 PM - Dinner">8:00 PM - Prime Dinner</option>
                      <option value="9:00 PM - Late Dinner">9:00 PM - Late Dinner</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4a3525] mb-1.5">
                  Special Occasion
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Family Get-Together', 'Birthday', 'Anniversary', 'None'] as const).map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setFormData({ ...formData, specialOccasion: occ })}
                      className={`py-2 px-2 text-center rounded-xl text-[11px] font-medium border transition-colors cursor-pointer ${
                        formData.specialOccasion === occ
                          ? 'bg-[#b87d14] text-white border-[#b87d14] font-semibold'
                          : 'bg-[#faf6ee] text-[#5c4636] border-[#e5d8c5] hover:border-[#c99732]'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4a3525] mb-1">
                  Special Notes / Requests (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="High-chair, quiet corner, celebration notes, or spice preference..."
                  className="w-full p-2.5 rounded-xl border border-[#e5d8c5] text-xs sm:text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none focus:border-[#b87d14] bg-[#faf6ee]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isSubmitting ? 'Saving Request...' : 'Request Family Table'}</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] text-[#755c47] mt-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>No advance booking fee required</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
