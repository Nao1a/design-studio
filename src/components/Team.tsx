import { useSiteData } from '../context/SiteDataContext';
import { committees, officers } from '../data/leadership';

export function Team() {
  const { teamMembers } = useSiteData();

  return (
    <section id="team" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <p className="section-label">Our team</p>
        <h2 className="section-title">Student leadership</h2>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 mt-9">
          {officers.map(({ role, names }) => (
            <div key={role} className="border-t-2 border-sky-700 pt-4">
              <dt className="text-sky-700 font-semibold mb-2">{role}</dt>
              {names.map(name => (
                <dd key={name} className="font-display text-xl sm:text-2xl leading-tight">{name}</dd>
              ))}
            </div>
          ))}
        </dl>

        <h3 className="font-display font-medium text-3xl mt-16 mb-5">Student committees</h3>
        <table className="block md:table w-full text-left">
          <thead className="hidden md:table-header-group bg-slate-900 text-white">
            <tr>
              {['Committee', 'Head', 'Supporting members'].map(label => (
                <th key={label} scope="col" className="px-4 py-3 font-semibold">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {committees.map(({ name, head, members }) => (
              <tr key={name} className="block md:table-row py-5 border-b border-slate-200">
                <th scope="row" className="block md:table-cell md:p-4 font-semibold text-lg mb-2">{name}</th>
                <td className="block md:table-cell md:p-4 text-slate-700">
                  <span className="md:hidden text-sky-700 font-semibold mr-2">Head</span>{head}
                </td>
                <td className="block md:table-cell md:p-4 text-slate-700">
                  <span className="md:hidden text-sky-700 font-semibold mr-2">Supporting members</span>
                  {members.join(', ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {teamMembers.length > 0 && (
          <>
            <h3 className="font-display font-medium text-3xl mt-16 mb-6">Mentors and studio team</h3>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map(member => (
                <li key={member.id} className="border-t border-slate-300 pt-4">
                  {member.avatar && <img className="w-16 h-16 object-cover mb-3" src={member.avatar} alt="" />}
                  <h4 className="font-display text-xl font-medium">{member.name}</h4>
                  <p className="text-sky-700">{member.role}</p>
                  {member.title !== member.role && <p className="text-sm text-slate-600">{member.title}</p>}
                  {member.bio && <p className="mt-2 text-slate-600">{member.bio}</p>}
                  {member.specialties.length > 0 && <p className="mt-2 text-sm text-slate-500">{member.specialties.join(' · ')}</p>}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
