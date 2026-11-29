import { FadeInFromBottom, fadeDownVariant } from "../Animations/FadeInFromBottom";
import { motion } from 'framer-motion';
import WorkInfo from "../../utils/WorkInfo";
import WorkTimeLineEntry from "../Core/WorkTimeLineEntry";

const Hero = () => {
  return(
      <section id="hero" className="w-full text-main-color font-Karantina">
        <div className="max-w-7xl mx-auto px-8 md:px-64 py-8">
            <FadeInFromBottom className="mx-5 text-center mb-12">
              <motion.div variants={fadeDownVariant} className="mb-6">
                <motion.h1 className="text-7xl font-bold">Jordan Yin</motion.h1>
                <motion.p className="text-lg">B.A. Computer Science · Boston University</motion.p>
                <motion.div className="text-2xl text-accent-color border-solid border-2 border-accent rounded-lg">
                  <motion.p>Software Engineer @ Manulife John Hancock</motion.p>
                </motion.div>
              </motion.div>
            </FadeInFromBottom>
            <div className="h-80 overflow-y-auto text-xl text-left font-Kay-Pho-Du">
              <div>
                <p> Incoming software engineer for the GRO program at Manulife John Hancock where I will be on a rotation for various engineering organizations in the company for two six month periods!</p>
              </div>
              <div>
              <br></br>
              </div>
                <h1 className="font-bold text-2xl">Previously!!!</h1>
                <div className="flex flex-col gap-4">
                  {WorkInfo.map(workEntry => (
                    <WorkTimeLineEntry
                      key={workEntry.Id}
                      Company={workEntry.Company}
                      Role={workEntry.Role}
                      Description={workEntry.Description}
                      CurrentJob={workEntry.CurrentJob}
                    />
                  ))}
                </div>
            </div>
        </div>
      </section>
  )
}

export default Hero;