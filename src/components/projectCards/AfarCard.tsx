'use client'
import Image from 'next/image'
import AfarPic from '../../assets/afar.jpg'
import PythonComponent from '../libraryCards/python'
import ROS2Component from '../libraryCards/ros2'
import GazeboComponent from '../libraryCards/gazebo'
import MuseSparkComponent from '../libraryCards/musespark'
import MCPComponent from '../libraryCards/mcp'
import ProjectCard from './ProjectCard'

export default function AfarCard() {
  return (
    <ProjectCard
      href="https://www.youtube.com/watch?v=Qr9KbRmg1x4"
      githubHref="https://github.com/KedarPanchal/Autonomous-Fly-Actuated-Rescuer"
      title="A.F.A.R(Meta AI Hackathon 2026)"
      date="October 2026 - November 2026"
      bullets={[
        "A search-and-rescue drone, simulated in Gazebo, that is piloted by a spiking model of a fruit fly's brain (5,573 connectome neurons) while Meta's Muse Spark guides the search for a missing person.",
        "Wired the drone's lidar and forward camera into the fly brain by encoding approaching objects as firing rates on its loom-detecting neurons, so a single Giant Fiber spike triggers a timed escape and a closest-approach prediction picks which way to dodge.",
        "Built the MCP mission layer that connects Muse Spark to the brain: Muse Spark, called through the Meta Model API, spots the person and picks the next search goal, while the fly brain keeps control of velocity so the dodge reflex can interrupt the search at any time.",
      ]}
      languages={<><PythonComponent /><ROS2Component /><GazeboComponent /><MuseSparkComponent /><MCPComponent /></>}
      media={<Image src={AfarPic.src} alt="A.F.A.R project logo" width="500" height="500" />}
    />
  );
}
