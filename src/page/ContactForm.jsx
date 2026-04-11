import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { useState } from "react";

// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = (data) => {
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_YOUR_TEMPLATE_ID,
        data,
        import.meta.env.VITE_YOUR_PUBLIC_KEY
      )
      .then(() => {
        setMessage("Gửi thành công, chúng tôi sẽ liên hệ lại trong thời gian sớm nhất!");
        reset();
        setTimeout(() => setMessage(""), 2000); // Clear message after 5 seconds
        
      })
      .catch(() => {
        setMessage("Gửi thất bại!");
      })
      .finally(() => setLoading(false));
  };

return (
  <section className="bg-gray-50 dark:bg-neutral-900 py-24" id="contact">
    <div className="max-w-3xl mx-auto px-4">
      
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
          Liên hệ tư vấn
        </h2>
        <p className="text-gray-500 mt-3">
          Để lại thông tin, chúng tôi sẽ liên hệ trong 24h.
        </p>
      </motion.div>

      {/* Form */}
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-white dark:bg-neutral-800 p-8 rounded-2xl shadow-lg space-y-6"
      >
        
        {/* Row 1 */}
        <div className="grid md:grid-cols-2 gap-5">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="label">Full Name *</label>
            <input
              placeholder="Nguyễn Văn A"
              {...register("fullName", { required: "Bắt buộc nhập" })}
              className="input"
            />
            {errors.fullName && (
              <p className="error">{errors.fullName.message}</p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="label">Email *</label>
            <input
              placeholder="email@gmail.com"
              {...register("email", {
                required: "Bắt buộc",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Email không hợp lệ",
                },
              })}
              className="input"
            />
            {errors.email && (
              <p className="error">{errors.email.message}</p>
            )}
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="grid md:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="label">Company</label>
            <input
              placeholder="ABC Company"
              {...register("company")}
              className="input"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="label">Phone</label>
            <input
              placeholder="0901234567"
              {...register("phone")}
              className="input"
              type="tel"
            />
          </motion.div>
        </div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <label className="label">Your message *</label>
          <textarea
            rows="4"
            placeholder="Mô tả nhu cầu của bạn..."
            {...register("message", { required: "Bắt buộc nhập" })}
            className="input"
          />
          {errors.message && (
            <p className="error">{errors.message.message}</p>
          )}
        </motion.div>

        {/* Button */}
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-xl transition-all shadow-md disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Request"}
        </motion.button>

        {/* Message */}
        {message && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-sm text-green-500"
          >
            {message}
          </motion.p>
        )}
      </motion.form>
    </div>
  </section>
);}
